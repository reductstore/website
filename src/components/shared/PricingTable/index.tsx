import React, { useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import { FaCheckCircle, FaTimes } from "react-icons/fa";
import PricingPlan from "./PricingPlan";
import CurrencySwitch from "../CurrencySwitch";
import {
  type Currency,
  REDUCTSTORE_MIN_TB,
  REDUCTSTORE_PRICING,
  formatCurrency,
} from "@site/src/lib/currency";
import { ACCOUNT_URL } from "@site/src/lib/links";
import useCurrency from "@site/src/lib/useCurrency";
import styles from "./styles.module.css";

type Plan = "free" | "pro" | "enterprise";

type Feature = {
  title: React.ReactNode;
  available: boolean;
  isCategoryHeader?: boolean;
};

const plans: { id: Plan; label: string }[] = [
  { id: "free", label: "Open Source" },
  { id: "pro", label: "Pro" },
  { id: "enterprise", label: "Enterprise" },
];

const createFeatures = (plan: Plan): Feature[] => {
  const isPaid = plan !== "free";
  const isEnterprise = plan === "enterprise";

  return [
    { title: "The store", available: true, isCategoryHeader: true },
    { title: "Time indexed object store", available: true },
    { title: "SDKs: Python, JavaScript, Go, Rust, C++", available: true },
    { title: "Any data, any size", available: true },
    { title: "ReductBridge", available: true },
    { title: "ReductCLI", available: true },
    { title: "ReductConsole", available: true },
    {
      title: "Data and storage",
      available: true,
      isCategoryHeader: true,
    },
    { title: "Query by time and label", available: true },
    { title: "Quota by volume, limits by age", available: true },
    {
      title: "Replication by label, catches up when back online",
      available: true,
    },
    { title: "Storage on S3 or Azure", available: isPaid },
    { title: "High availability", available: isPaid },
    {
      title: isPaid ? (
        <Link href="/docs/extensions/official/select-ext">
          <b>ReductSelect: SQL over CSV, JSON and Parquet</b>
        </Link>
      ) : (
        "ReductSelect: SQL over CSV, JSON and Parquet"
      ),
      available: isPaid,
    },
    {
      title: isPaid ? (
        <Link href="/docs/extensions/official/ros-ext">
          <b>ReductROS: ROS to JSON and MCAP</b>
        </Link>
      ) : (
        "ReductROS: ROS to JSON and MCAP"
      ),
      available: isPaid,
    },
    {
      title: isPaid ? (
        <Link href="/docs/extensions/official/video-ext">
          <b>ReductVideo: H.264 to MP4</b>
        </Link>
      ) : (
        "ReductVideo: H.264 to MP4"
      ),
      available: isPaid,
    },
    {
      title: "Deployment",
      available: true,
      isCategoryHeader: true,
    },
    { title: "Docker and Kubernetes", available: true },
    { title: "Grafana plugin", available: true },
    { title: "Air gapped sites, without internet", available: plan !== "pro" },
    {
      title: "Run by us, in your cloud (BYOC) or on your server",
      available: isEnterprise,
    },
    {
      title: "Support",
      available: true,
      isCategoryHeader: true,
    },
    { title: "Community support", available: true },
    { title: "Commercial support", available: isPaid },
    { title: "Long term support", available: isEnterprise },
    { title: "Setup with our engineers", available: isEnterprise },
    { title: "SLA", available: isEnterprise },
    { title: "Yearly contract with invoice", available: isEnterprise },
    { title: "Price by volume", available: isEnterprise },
  ];
};

const summaryBullets = (plan: Plan): React.ReactNode[] => {
  const features = createFeatures(plan);
  const baseline = createFeatures("free");
  const available = features.filter(
    (feature, index) =>
      !feature.isCategoryHeader &&
      feature.available &&
      (plan === "free" || !baseline[index].available),
  );

  if (plan === "free") {
    return [
      "Any data, any size",
      "Query by time and label",
      "Quota by volume, limits by age",
      "Replication by label, catches up when back online",
      "ReductBridge, ReductConsole, ReductCLI and five SDKs",
    ];
  }

  return [
    <strong key="plus">Everything in Open Source, plus</strong>,
    ...available.slice(0, 5).map((feature) => feature.title),
  ];
};

const availabilityIcon = (available: boolean) =>
  available ? (
    <FaCheckCircle aria-label="Included" className={styles.featureIcon} />
  ) : (
    <FaTimes aria-label="Not included" className={styles.unavailableIcon} />
  );

const perGb = (currency: Currency) =>
  formatCurrency(REDUCTSTORE_PRICING[currency].perGbMonth, currency, 3);
const perTb = (currency: Currency) =>
  formatCurrency(REDUCTSTORE_PRICING[currency].perTbMonth, currency);

export function PricingComparison() {
  const features = createFeatures("free");
  const currency = useCurrency();
  // The Enterprise page jumps to this group.
  useBrokenLinks().collectAnchor("support");

  return (
    <section className={styles.comparisonSection} aria-label="Plan comparison">
      <div className={styles.comparisonScroll}>
        <table className={styles.comparisonTable}>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col">
                  {plan.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Price</th>
              <td>{formatCurrency(0, currency)}</td>
              <td>
                First instance free up to 1 TB. Above that, {perTb(currency)}{" "}
                per TB per month ({perGb(currency)} per GB) for all stored data,
                excl. VAT
              </td>
              <td>Custom pricing</td>
            </tr>
            <tr>
              <th scope="row">Runs on</th>
              <td>Devices, servers, cloud</td>
              <td>Devices, servers, cloud</td>
              <td>Anywhere, also run by us</td>
            </tr>
            <tr>
              <th scope="row">Internet connection</th>
              <td>Not needed</td>
              <td>Once a day, only for the license</td>
              <td>Not needed, offline license</td>
            </tr>
            <tr>
              <th scope="row">Billing</th>
              <td>Free</td>
              <td>Monthly by card</td>
              <td>Yearly contract with invoice</td>
            </tr>
            {features.map((feature, index) => {
              if (feature.isCategoryHeader) {
                return (
                  <tr
                    key={index}
                    id={feature.title === "Support" ? "support" : undefined}
                    className={styles.categoryHeader}
                  >
                    <th colSpan={plans.length + 1} scope="colgroup">
                      <strong>{feature.title}</strong>
                    </th>
                  </tr>
                );
              }

              return (
                <tr key={index}>
                  <th scope="row">{feature.title}</th>
                  {plans.map((plan) => (
                    <td key={plan.id}>
                      {availabilityIcon(
                        createFeatures(plan.id)[index].available,
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={styles.termsContainer}>
        <a href="/terms" className={styles.termsLink}>
          Terms &amp; Conditions
        </a>
      </p>
    </section>
  );
}

export default function PricingTable() {
  const currency = useCurrency();
  const [storageGb, setStorageGb] = useState(REDUCTSTORE_MIN_TB * 1000);
  const monthlyPrice = storageGb * REDUCTSTORE_PRICING[currency].perGbMonth;

  return (
    <>
      <div className={styles.currencyRow}>
        <CurrencySwitch />
      </div>
      <div className={styles.pricingTable}>
        <PricingPlan
          title="Open Source"
          tagline="ReductStore and its tools"
          price={
            <span className={styles.price}>{formatCurrency(0, currency)}</span>
          }
          actions={
            <Link
              className="button button--secondary button--lg"
              to="/docs/getting-started"
            >
              Get started
            </Link>
          }
          bullets={summaryBullets("free")}
        />
        <PricingPlan
          title="Pro"
          tagline="Free up to 1 TB. Above that, all stored data is billed"
          price={
            <div className={styles.proPrice}>
              <p>
                <span>{perGb(currency)}</span> / GB / month
              </p>
              <label className={styles.storageGauge}>
                <span className={styles.storageGaugeHeader}>
                  <span>Peak storage: {storageGb.toLocaleString()} GB</span>
                  <span>Scales to any storage volume</span>
                </span>
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1"
                  value={storageGb}
                  onChange={(event) => setStorageGb(Number(event.target.value))}
                />
              </label>
              {storageGb < 100000 ? (
                <output className={styles.gaugePrice}>
                  {storageGb <= REDUCTSTORE_MIN_TB * 1000
                    ? "Free for your first instance"
                    : `${formatCurrency(monthlyPrice, currency, 2)} per month`}
                </output>
              ) : (
                <div className={styles.volumeBanner}>
                  <p>
                    <strong>Need more?</strong> The Pro plan scales to as much
                    storage as you need.
                  </p>
                  <Link
                    className="button button--primary button--sm"
                    to="/contact"
                  >
                    Talk to us
                  </Link>
                </div>
              )}
            </div>
          }
          actions={
            <>
              <a
                className="button button--primary button--lg"
                href={ACCOUNT_URL}
              >
                Use Pro
              </a>
              <Link to="#calculator">Estimate costs</Link>
            </>
          }
          bullets={summaryBullets("pro")}
          isHighlight
        />
        <PricingPlan
          title="Enterprise"
          tagline="Offline license, or run by us"
          price={<span className={styles.price}>Custom pricing</span>}
          actions={
            <Link className="button button--secondary button--lg" to="/contact">
              Talk to us
            </Link>
          }
          bullets={[
            <strong key="plus">Everything in Pro, plus</strong>,
            "Offline license for air gapped sites",
            "Yearly contract with invoice",
            "SLA, long term support and setup",
            "Run by us, in your cloud (BYOC) or on your server",
          ]}
        />
      </div>
      <p className={styles.detailsLink}>
        <Link to="/pricing/details">
          Compare the plans <span aria-hidden="true">→</span>
        </Link>
      </p>
    </>
  );
}
