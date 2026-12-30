import React from "react";
import type { JSX } from "react";
import InstallClientCLI from "@site/src/components/docs/InstallClientCLI";
import InstallReductBridge from "@site/src/components/docs/InstallReductBridge";
import InstallReductStore from "@site/src/components/docs/InstallReductStore";
import NewsForm from "@site/src/components/forms/NewsForm";
import ClientSDKs from "@site/src/components/homepage/ClientSDKs";
import ProductPage from "@site/src/components/shared/ProductPage";
import styles from "./styles.module.css";

export default function DownloadPage(): JSX.Element {
  return (
    <ProductPage
      title="Download for Linux, Windows and macOS"
      description="Download ReductStore, ReductCLI, ReductBridge and the client SDKs for Linux, Windows and macOS."
      name="Download"
      intro="For Linux, Windows, macOS and Docker. New here? The guide takes you to your first record."
      primary={{ label: "Get started", to: "/docs/getting-started" }}
      secondary={{
        label: "Source code",
        to: "https://github.com/reductstore/reductstore",
      }}
    >
      <div className={styles.parts}>
        <section>
          <InstallReductStore as="h2" />
        </section>
        <section>
          <InstallReductBridge as="h2" />
        </section>
        <section>
          <InstallClientCLI as="h2" />
        </section>
        <section>
          <ClientSDKs as="h2" />
        </section>
        <NewsForm about="release" />
      </div>
    </ProductPage>
  );
}
