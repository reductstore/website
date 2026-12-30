import React from "react";
import type { JSX } from "react";
import SiteForm from "../SiteForm";

/** For ReductStore, run by us. */
export default function DemoServerForm(): JSX.Element {
  return (
    <SiteForm
      id="hosted"
      fields={[
        { name: "name", label: "Name", autoComplete: "name", maxLength: 120 },
        {
          name: "email",
          label: "Work email",
          type: "email",
          autoComplete: "email",
        },
        { name: "company", label: "Company", autoComplete: "organization" },
        {
          name: "where",
          label: "Where should it run? AWS, Azure or your server",
        },
        {
          name: "volume",
          label: "How much data do you record?",
          optional: true,
        },
      ]}
    />
  );
}
