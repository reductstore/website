// Writes one form entry to Pipedrive: a person, a lead and a note.
// Persons use API v2. Leads and notes are only available in v1.
const LABEL_FORMS = "9c74ff40-b890-11f0-87f2-091679d9e1bf"; // lead label "Forms"
const TIMEOUT_MS = 8000;

const escapeHtml = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

async function call(config, method, path, body) {
  const response = await fetch(`${config.baseUrl}${path}`, {
    method,
    headers: {
      "x-api-token": config.token,
      "Content-Type": "application/json",
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  // Never put the answer in the error: it can hold personal data.
  if (!response.ok)
    throw new Error(
      `Pipedrive ${method} ${path.split("?")[0]}: ${response.status}`,
    );
  return (await response.json()).data;
}

async function findOrCreatePerson(config, values) {
  const query = new URLSearchParams({
    term: values.email,
    fields: "email",
    exact_match: "true",
    limit: "1",
  });
  const found = await call(config, "GET", `/api/v2/persons/search?${query}`);
  const known = found?.items?.[0]?.item?.id;
  if (known) return known;

  const person = await call(config, "POST", "/api/v2/persons", {
    name: values.name || values.email,
    emails: [{ value: values.email, primary: true, label: "work" }],
  });
  return person.id;
}

function noteFor(form, values, page) {
  const lines = Object.entries(form.fields)
    .filter(([key]) => values[key])
    .map(
      ([key, rule]) =>
        `<b>${rule.label}:</b> ${escapeHtml(values[key]).replace(/\r?\n/g, "<br>")}`,
    );
  return [
    `<b>Website form:</b> ${form.title}`,
    ...lines,
    `<b>Page:</b> ${escapeHtml(page)}`,
    `<b>Sent:</b> ${new Date().toISOString()}`,
  ].join("<br>");
}

async function saveLead(config, { form, values, page }) {
  const personId = await findOrCreatePerson(config, values);
  const lead = await call(config, "POST", "/api/v1/leads", {
    title: `Web Form Lead ${values.name || values.email} (${form.title})`,
    person_id: personId,
    label_ids: [LABEL_FORMS],
  });
  await call(config, "POST", "/api/v1/notes", {
    lead_id: lead.id,
    content: noteFor(form, values, page),
  });
}

module.exports = { saveLead };
