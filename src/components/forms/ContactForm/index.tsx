import React from "react";
import type { JSX } from "react";
import SiteForm from "../SiteForm";

export default function ContactForm(): JSX.Element {
  return (
    <SiteForm
      id="contact"
      fields={[
        { name: "name", label: "Name", autoComplete: "name", maxLength: 120 },
        {
          name: "email",
          label: "Work email",
          type: "email",
          autoComplete: "email",
        },
        {
          name: "company",
          label: "Company",
          autoComplete: "organization",
          optional: true,
        },
        {
          name: "message",
          label: "Your message",
          type: "textarea",
          maxLength: 5000,
        },
      ]}
    />
  );
}
