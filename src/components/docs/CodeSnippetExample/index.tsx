import React, { useState } from "react";
import TabRow from "@site/src/components/shared/TabRow";
import styles from "./styles.module.css";
import CodeBlock from "@theme/CodeBlock";

import {
  pythonCodeExample,
  JavascriptCodeExample,
  CplusPlusCodeExample,
  rustCodeExample,
  CurlCodeExample,
  GoCodeExample,
} from "./CodeExamples";

const codeSnippets = {
  python: pythonCodeExample,
  javascript: JavascriptCodeExample,
  go: GoCodeExample,
  cplusplus: CplusPlusCodeExample,
  rust: rustCodeExample,
  curl: CurlCodeExample,
};

const getLanguageClass = (languageKey) => {
  const languageClassMap = {
    python: "language-python",
    javascript: "language-javascript",
    go: "language-go",
    cplusplus: "language-cpp",
    rust: "language-rust",
    curl: "language-bash",
  };

  return languageClassMap[languageKey] || "language-none";
};

export default function CodeSnippetExample() {
  const [activeTab, setActiveTab] = useState("python");

  return (
    <>
      <TabRow
        label="Language"
        className={styles.tabs}
        tabs={Object.keys(codeSnippets)}
        active={activeTab}
        onChange={setActiveTab}
      />

      {activeTab && (
        <div className={styles.tabContent}>
          <CodeBlock className={getLanguageClass(activeTab)}>
            {codeSnippets[activeTab]}
          </CodeBlock>
        </div>
      )}
    </>
  );
}
