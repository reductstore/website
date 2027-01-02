import React from "react";
import type { JSX } from "react";
import CurrencySwitch from "@site/src/components/shared/CurrencySwitch";
import { PricingComparison } from "@site/src/components/shared/PricingTable";
import ProductPage from "@site/src/components/shared/ProductPage";
import { ACCOUNT_URL } from "@site/src/lib/links";
import styles from "../styles.module.css";

export default function PricingDetails(): JSX.Element {
  return (
    <ProductPage
      title="Compare the plans"
      description="Compare Reduct Open Source, Reduct Pro and Reduct Enterprise: features, support and prices."
      name="Compare the plans"
      intro="Open source is the full store for your devices. Pro adds S3 and Azure, high availability, SQL, ROS and video. Enterprise adds air gapped sites and an SLA."
      primary={{ label: "Use Pro", to: ACCOUNT_URL }}
      secondary={{ label: "Talk to us", to: "/contact" }}
    >
      <div className={styles.currency}>
        <CurrencySwitch />
      </div>
      <PricingComparison />
    </ProductPage>
  );
}
