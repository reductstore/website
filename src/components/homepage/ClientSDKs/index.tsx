import React, { useState } from "react";
import type { JSX } from "react";
import TabRow from "@site/src/components/shared/TabRow";
import styles from "./styles.module.css";
import CodeBlock from "@theme/CodeBlock";

export default function ClientSDKs(props): JSX.Element {
  const Title = props.as ?? "h3";
  const [activeTab, setActiveTab] = useState("Python");

  return (
    <>
      <Title>Client SDKs</Title>
      <TabRow
        label="SDKs"
        className={styles.tabs}
        tabs={["Python", "Node.js", "C++ (cmake)", "Rust", "Go"]}
        active={activeTab}
        onChange={setActiveTab}
      />
      <div className={styles.tabContent}>
        {activeTab === "Python" && (
          <CodeBlock className="language-bash">{pythonSDK}</CodeBlock>
        )}
        {activeTab === "Node.js" && (
          <CodeBlock className="language-bash">{nodeSDK}</CodeBlock>
        )}
        {activeTab === "C++ (cmake)" && (
          <CodeBlock className="language-bash">{cppSDK}</CodeBlock>
        )}
        {activeTab === "Rust" && (
          <>
            <CodeBlock className="language-bash">{rustSDK}</CodeBlock>
          </>
        )}
        {activeTab === "Go" && (
          <CodeBlock className="language-bash">{goSDK}</CodeBlock>
        )}
      </div>
    </>
  );
}

const pythonSDK = `
pip install -U reduct-py
`.trim();

const nodeSDK = `
npm i reduct-js
`.trim();

const cppSDK = `
include(FetchContent)

set(REDUCT_CPP_USE_FETCHCONTENT ON CACHE BOOL "" FORCE)
FetchContent_Declare(
    reductcpp
    GIT_REPOSITORY https://github.com/reductstore/reduct-cpp
    GIT_TAG main
)
FetchContent_MakeAvailable(reductcpp)
`.trim();

const rustSDK = `
cargo install reduct-rs
`.trim();

const goSDK = `
go get github.com/reductstore/reduct-go
`.trim();
