import Link from "@docusaurus/Link";
import { ACCOUNT_URL } from "@site/src/lib/links";
import Admonition from "@theme/Admonition";

const DemoLicenseNote = () => {
  return (
    <Admonition type="info" title="License Information">
      <p>
        This feature is available in <strong>Reduct Pro</strong> under a
        commercial license. For testing, you can either use a free demo server
        or use Pro on your own hardware. Your first instance is free up to 1 TB.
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
  );
};

export default DemoLicenseNote;
