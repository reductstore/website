import React from "react";
import type { JSX } from "react";
import ContactForm from "@site/src/components/forms/ContactForm";
import ProductPage, { Cards } from "@site/src/components/shared/ProductPage";
import styles from "./styles.module.css";

const others = [
  {
    title: "Ask the community",
    text: "Questions about your setup, ideas, tips.",
    to: "https://community.reduct.store/",
  },
  {
    title: "Report a bug",
    text: "Open an issue on GitHub.",
    to: "https://github.com/reductstore/reductstore/issues",
  },
];

export default function ContactPage(): JSX.Element {
  return (
    <ProductPage
      title="Contact"
      description="Write to the team behind Reduct, ask the community or report a bug."
      name="Talk to us"
      intro="Your message goes straight to the people who build Reduct."
    >
      <div className={styles.columns}>
        <ContactForm />
        <Cards items={others} />
      </div>
    </ProductPage>
  );
}
