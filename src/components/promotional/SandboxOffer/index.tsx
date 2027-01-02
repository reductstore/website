import Link from "@docusaurus/Link";
import { ACCOUNT_URL } from "@site/src/lib/links";
import Admonition from "@theme/Admonition";

const SandboxOffer = () => {
  return (
    <>
      <Admonition type="info" title="Get Started for Free">
        <p>
          Get your own ReductStore environment with{" "}
          <strong>10GB free cloud storage</strong> or use{" "}
          <strong>Pro on your own hardware</strong>. Your first instance is free
          up to 1 TB.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link
            className="button button--primary"
            to="/solutions/cloud"
            style={{ textDecoration: "none" }}
          >
            Get Demo Server
          </Link>
          <Link
            className="button button--secondary"
            to={ACCOUNT_URL}
            style={{ textDecoration: "none" }}
          >
            Use Pro
          </Link>
        </div>
      </Admonition>
    </>
  );
};

export default SandboxOffer;
