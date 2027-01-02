import React from "react";
import type { JSX } from "react";
import BrowserOnly from "@docusaurus/BrowserOnly";
import CodeBlock from "@theme/CodeBlock";
import InstallClientCLI from "@site/src/components/docs/InstallClientCLI";
import OperatePage from "@site/src/components/operate/OperatePage";
import { Section } from "@site/src/components/shared/ProductPage";

const examples = `# Export one moment to a folder
reduct-cli cp local/robot ./export --when '{"&zone": {"$eq": "dock"}}'

# Copy only what is new to another instance, for example every night
reduct-cli cp local/robot cloud/robot --from-last

# What is in the store? As JSON, for a script or an agent
reduct-cli bucket ls local --full --json

# A token for an agent: reads one bucket, ends after a day
reduct-cli token create local/agent --read-bucket robot --expires-in 1d`;

export default function CliPage(): JSX.Element {
  return (
    <OperatePage
      tool="cli"
      title="ReductCLI, operate ReductStore in the terminal"
      description="ReductCLI is the command line tool for ReductStore, for scripts and agents. Copy and export data, manage buckets and tokens."
      headline="For scripts and agents"
      intro="Copy data from a device to the cloud, export one moment to files, and set up buckets, replication and tokens."
      primary={{ label: "Install", to: "#install" }}
      secondary={{ label: "Read the docs", to: "/docs/cli" }}
      picture={
        <BrowserOnly fallback={<div style={{ height: 420 }} />}>
          {() => {
            const TerminalAnimation =
              require("@site/src/components/homepage/TerminalAnimation").default;
            return (
              <div style={{ minWidth: 480 }}>
                <TerminalAnimation fontSize={16} minColumns={90} />
              </div>
            );
          }}
        </BrowserOnly>
      }
    >
      <Section title="Commands to start with">
        <CodeBlock language="bash">{examples}</CodeBlock>
      </Section>
      <Section id="install" title="Install">
        <InstallClientCLI />
      </Section>
    </OperatePage>
  );
}
