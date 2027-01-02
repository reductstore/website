const { readForm } = require("./forms");
const { saveLead } = require("./pipedrive");

const MAX_BODY = 20_000;

const reply = (status, jsonBody) => ({
  status,
  jsonBody,
  headers: { "Cache-Control": "no-store" },
});

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
};

// The browser must be on the same site as this function.
function sameSite(request) {
  const origin = hostOf(request.headers.get("origin"));
  const own = [
    request.headers.get("x-forwarded-host"),
    hostOf(request.headers.get("x-ms-original-url")),
    request.headers.get("host"),
  ];
  return origin !== null && own.includes(origin);
}

async function handleForm(request, context) {
  if (!sameSite(request)) return reply(403, { error: "Not allowed" });

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return reply(413, { error: "Too long" });
    body = JSON.parse(text);
  } catch {
    return reply(400, { error: "Not readable" });
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return reply(400, { error: "Not readable" });

  // Hidden field that people never see. Bots fill it and get a normal answer.
  if (body.website) return reply(200, { ok: true });

  const { error, field, form, values } = readForm(request.params.form, body);
  if (error) return reply(400, { error, field });

  const token = process.env.PIPEDRIVE_API_TOKEN;
  if (!token) {
    context.error("PIPEDRIVE_API_TOKEN is not set");
    return reply(503, { error: "The form is not available" });
  }

  try {
    await saveLead(
      {
        token,
        baseUrl:
          process.env.PIPEDRIVE_BASE_URL || "https://reductstore.pipedrive.com",
      },
      {
        form,
        values,
        page: typeof body.page === "string" ? body.page.slice(0, 300) : "",
      },
    );
  } catch (cause) {
    context.error(cause.message);
    return reply(502, { error: "The form could not be sent" });
  }
  return reply(200, { ok: true });
}

module.exports = { handleForm };
