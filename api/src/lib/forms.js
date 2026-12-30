// The forms of the website and the fields each one may send.
// The names match the ids and inputs in src/components/forms/.
const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;

const name = { label: "Name", max: 120, required: true };
const email = { label: "Email", max: 200, required: true };
const company = { label: "Company", max: 200 };

const FORMS = {
  contact: {
    title: "Contact",
    fields: {
      name,
      email,
      company,
      message: { label: "Message", max: 5000, required: true },
    },
  },
  hosted: {
    title: "Run by us",
    fields: {
      name,
      email,
      company: { ...company, required: true },
      where: { label: "Where should it run", max: 200, required: true },
      volume: { label: "How much data", max: 200 },
    },
  },
  semantic: { title: "Semantic query engine", fields: { email } },
  release: { title: "Next release", fields: { email } },
};

// Returns { form, values } or { error, field }.
function readForm(id, body) {
  if (!Object.hasOwn(FORMS, id)) return { error: "Unknown form" };
  const form = FORMS[id];
  const values = {};

  for (const [key, rule] of Object.entries(form.fields)) {
    const raw = body[key];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      if (rule.required)
        return { error: `${rule.label} is missing`, field: key };
      continue;
    }
    if (value.length > rule.max)
      return { error: `${rule.label} is too long`, field: key };
    values[key] = value;
  }

  if (!EMAIL.test(values.email))
    return { error: "This email address does not look right", field: "email" };
  return { form, values };
}

module.exports = { FORMS, readForm };
