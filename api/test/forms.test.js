const { test, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { handleForm } = require("../src/lib/handler");

let server, calls, known, failOn, errors;

beforeEach(async () => {
  calls = [];
  errors = [];
  known = false;
  failOn = null;
  server = http.createServer(async (req, res) => {
    let text = "";
    for await (const chunk of req) text += chunk;
    const path = req.url.split("?")[0];
    calls.push({
      path,
      url: req.url,
      token: req.headers["x-api-token"],
      body: text && JSON.parse(text),
    });
    res.statusCode = path === failOn ? 500 : 200;
    const data = path.endsWith("/search")
      ? { items: known ? [{ item: { id: 7 } }] : [] }
      : { id: path.endsWith("/leads") ? "lead-1" : 8 };
    res.end(JSON.stringify({ success: true, data }));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  process.env.PIPEDRIVE_API_TOKEN = "secret";
  process.env.PIPEDRIVE_BASE_URL = `http://127.0.0.1:${server.address().port}`;
});

afterEach(() => new Promise((done) => server.close(done)));

const send = (form, body, headers = {}) =>
  handleForm(
    {
      params: { form },
      headers: new Headers({
        origin: "https://www.reduct.so",
        "x-forwarded-host": "www.reduct.so",
        ...headers,
      }),
      text: async () =>
        typeof body === "string" ? body : JSON.stringify(body),
    },
    { error: (message) => errors.push(message) },
  );

const contact = { name: "Ada", email: "ada@example.com", message: "Hi" };

test("a contact message becomes a person, a lead and a note", async () => {
  const answer = await send("contact", {
    ...contact,
    message: "a <b>\nsecond line",
    page: "/contact",
  });
  assert.equal(answer.status, 200);
  assert.deepEqual(
    calls.map((c) => c.path),
    [
      "/api/v2/persons/search",
      "/api/v2/persons",
      "/api/v1/leads",
      "/api/v1/notes",
    ],
  );
  assert.ok(calls.every((c) => c.token === "secret"));
  assert.equal(calls[2].body.person_id, 8);
  assert.match(calls[3].body.content, /a &lt;b&gt;<br>second line/);
});

test("a known person is not created again", async () => {
  known = true;
  assert.equal((await send("contact", contact)).status, 200);
  assert.equal(calls.length, 3);
  assert.equal(calls[1].body.person_id, 7);
});

test("sign ups need only an email address", async () => {
  for (const form of ["release", "semantic"])
    assert.equal((await send(form, { email: "a+b@example.com" })).status, 200);
  assert.match(calls[0].url, /term=a%2Bb%40example.com/);
});

test("run by us needs the company and the place, not the volume", async () => {
  const hosted = { name: "Ada", email: "ada@example.com", company: "Acme" };
  const missing = await send("hosted", hosted);
  assert.equal(missing.status, 400);
  assert.equal(missing.jsonBody.field, "where");
  const where = "Azure";
  assert.equal((await send("hosted", { ...hosted, where })).status, 200);
});

test("the hidden field stops bots without telling them", async () => {
  const answer = await send("contact", { ...contact, website: "x" });
  assert.equal(answer.status, 200);
  assert.equal(calls.length, 0);
});

test("wrong input never reaches Pipedrive", async () => {
  const cases = [
    [await send("contact", { ...contact, email: "nope" }), 400],
    [await send("contact", { ...contact, message: "" }), 400],
    [await send("contact", { ...contact, name: "x".repeat(121) }), 400],
    [await send("constructor", contact), 400],
    [await send("contact", "{"), 400],
    [await send("contact", "null"), 400],
    [await send("contact", "x".repeat(20_001)), 413],
    [await send("contact", contact, { origin: "https://evil.example" }), 403],
  ];
  for (const [answer, status] of cases) assert.equal(answer.status, status);
  assert.equal(calls.length, 0);
});

test("a Pipedrive error is reported and logged without personal data", async () => {
  failOn = "/api/v1/notes";
  assert.equal((await send("contact", contact)).status, 502);
  assert.equal(errors.length, 1);
  assert.doesNotMatch(errors[0], /ada/);
});

test("without the key the form says it is not available", async () => {
  delete process.env.PIPEDRIVE_API_TOKEN;
  assert.equal((await send("contact", contact)).status, 503);
});
