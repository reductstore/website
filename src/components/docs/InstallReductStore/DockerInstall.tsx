import React from "react";
import CodeBlock from "@theme/CodeBlock";

export default function DockerContent() {
  return (
    <>
      <p>Compatible with the amd64, arm64 and arm32 architectures.</p>
      <CodeBlock className="language-bash">
        {
          'docker run -p 8383:8383 -v reduct-data:/data -e RS_API_TOKEN="my-token" reduct/store:latest'
        }
      </CodeBlock>
    </>
  );
}
