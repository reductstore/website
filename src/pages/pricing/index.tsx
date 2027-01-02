import Link from "@docusaurus/Link";
import PricingTable from "@site/src/components/shared/PricingTable";
import ProductPage, { Section } from "@site/src/components/shared/ProductPage";
import Faq from "@site/src/components/shared/Faq";
import CostCalculator from "@site/src/components/calculator/CostCalculator";
import { ACCOUNT_URL } from "@site/src/lib/links";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import {
  type Currency,
  REDUCTSTORE_MIN_TB,
  REDUCTSTORE_PRICING,
  formatCurrency,
} from "@site/src/lib/currency";
import useCurrency from "@site/src/lib/useCurrency";
import { JSX } from "react";
import styles from "./styles.module.css";

type ReductProCustomFields = { portalUrl?: string };

export default function Pricing(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  const { portalUrl } = siteConfig.customFields as ReductProCustomFields;
  const currency = useCurrency();
  return (
    <ProductPage
      title="Pricing"
      description="Reduct Open Source is free. Reduct Pro costs €15 or $18 per TB and month, with the first instance free up to 1 TB. Reduct Enterprise has a yearly contract."
      name="Pricing"
      intro="Start with open source. Use Pro from device to cloud. Enterprise also runs in air gapped networks."
    >
      <div className={styles.plans}>
        <PricingTable />
      </div>
      <Section id="calculator" title="Calculate your storage cost">
        <CostCalculator />
      </Section>
      <Section title="Questions">
        <Faq faqs={pricingFaqs(currency, portalUrl)} defaultOpenCount={1} />
      </Section>
    </ProductPage>
  );
}

const pricingFaqs = (currency: Currency, portalUrl?: string) => [
  {
    question: "How is Pro billed?",
    answer: `Your first instance is free up to ${REDUCTSTORE_MIN_TB} TB. A paid subscription covers all stored data, not only the part above ${REDUCTSTORE_MIN_TB} TB. Example: 1.2 TB cost ${formatCurrency(1200 * REDUCTSTORE_PRICING[currency].perGbMonth, currency, 2)} per month. We bill your peak storage at the end of the month, by card, Apple Pay, Google Pay or Link.`,
  },
  {
    question: "Where do I get the license key?",
    answer: (
      <p>
        In <a href={ACCOUNT_URL}>your account</a>, after the payment.{" "}
        <Link to="/docs/configuration#license-configuration">
          How to set the key
        </Link>
      </p>
    ),
  },
  {
    question: "Where can Pro run?",
    answer:
      "In your own cloud account, on your own hardware, or on edge devices. Once a day, ReductStore checks the license and reports how much it stores. Your records are never sent, and your devices can go offline in between.",
  },
  {
    question: "When do I need Enterprise?",
    answer: (
      <p>
        When your site has no internet, when you want to pay by yearly invoice,
        or when you want us to run it. <Link to="/contact">Talk to us</Link>.
      </p>
    ),
  },
  {
    question: "What about VAT?",
    answer:
      "19% in Germany. EU businesses with a valid VAT ID use the reverse charge mechanism. No German VAT for customers outside the EU.",
  },
  {
    question: "How do I cancel?",
    answer: (
      <p>
        In the{" "}
        {portalUrl ? (
          <a href={portalUrl}>customer portal</a>
        ) : (
          "customer portal"
        )}
        . The license stays active until the end of the billing period.
      </p>
    ),
  },
  {
    question: "Does ReductStore remain open source?",
    answer:
      "Yes, under Apache 2.0. The commercial terms only apply to what Pro and Enterprise add.",
  },
];
