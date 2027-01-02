export const pythonCodeExample = `
import time
import asyncio
from reduct import Client, Bucket

async def main():
    client = Client("http://127.0.0.1:8383", api_token="my-token")
    bucket: Bucket = await client.create_bucket("my-bucket", exist_ok=True)

    ts = time.time_ns() // 1000
    await bucket.write("entry-1", b"Hey!!", ts)
    async with bucket.read("entry-1", ts) as record:
        data = await record.read_all()
        print(data)

asyncio.run(main())
`.trim();

export const JavascriptCodeExample = `
const {Client} = require("reduct-js")
const client = new Client("http://127.0.0.1:8383", { apiToken: "my-token" });

const main = async () => {
  const bucket = await client.getOrCreateBucket("bucket");

  const timestamp = BigInt(Date.now()) * 1000n;
  let record = await bucket.beginWrite("entry-1", timestamp);
  await record.write("Hello, World!");

  record = await bucket.beginRead("entry-1", timestamp);
  console.log((await record.read()).toString());
};

main()
    .then(() => console.log("done"))
    .catch((err) => console.error("oops: ", err));
`.trim();

export const GoCodeExample = `
package main

import (
	"context"
	reduct "github.com/reductstore/reduct-go"
	"time"
)

func main() {
	ctx := context.Background()
	// 1. Create a ReductStore client
	client := reduct.NewClient("http://localhost:8383", reduct.ClientOptions{
		APIToken: "my-token",
	})
	bucket, err := client.CreateOrGetBucket(ctx, "my-bucket", nil)
	if err != nil {
		panic(err)
	}

	timestamp := time.Now().UnixMicro()
	writer := bucket.BeginWrite(ctx, "entry-1",
		&reduct.WriteOptions{Timestamp: timestamp})
	err = writer.Write("Hello, World!")
	if err != nil {
		panic(err)
	}

	record, err := bucket.BeginRead(ctx, "entry-1", &timestamp)
	if err != nil {
		panic(err)

	}

	println(record.ReadAsString())
}
`.trim();

export const CplusPlusCodeExample = `
#include <reduct/client.h>
#include <iostream>

using reduct::IBucket;
using reduct::IClient;

int main() {
  auto client = IClient::Build("http://127.0.0.1:8383", {.api_token = "my-token"});
  auto [bucket, create_err] = client->GetOrCreateBucket("bucket");

  IBucket::Time ts = IBucket::Time::clock::now();
  [[maybe_unused]] auto err = bucket->Write("entry-1", ts, [](auto rec) {
    rec->WriteAll("Hello, World!");
  });

  err = bucket->Read("entry-1", ts, [](auto rec) {
    std::cout << "Read record: "
      << rec.ReadAll().result << std::endl;
    return true;
  });
}
`.trim();

export const rustCodeExample = `
use bytes::Bytes;
use reduct_rs::{ReductError, ReductClient};
use std::str::from_utf8;
use std::time::SystemTime;
use tokio;

#[tokio::main]
async fn main() -> Result<(), ReductError> {
    let timestamp = SystemTime::now();

    let client = ReductClient::builder()
        .url("http://127.0.0.1:8383")
        .api_token("my-token")
        .build();
    let bucket = client.create_bucket("test").exist_ok(true).send().await?;
    bucket
        .write_record("entry-1")
        .timestamp(timestamp)
        .data(Bytes::from("Hello, World!")).send().await?;

    let record = bucket
        .read_record("entry-1")
        .timestamp(timestamp).send().await?;

    println!(
        "Data: {}",
        from_utf8(&record.bytes().await?.to_vec()).unwrap()
    );

    Ok(())
}
`.trim();

export const CurlCodeExample = `
API="http://127.0.0.1:8383/api/v1"
AUTH="Authorization: Bearer my-token"

# Create a bucket with a FIFO quota of 1 GB
curl -X POST -H "$AUTH" "$API/b/my-bucket" \\
  -d '{"quota_type": "FIFO", "quota_size": 1000000000}'

# Write a record, the time is in microseconds
TS="$(date +%s)000000"
curl -X POST -H "$AUTH" "$API/b/my-bucket/entry-1?ts=$TS" -d "Hello, World!"

# Read it by its time
curl -H "$AUTH" "$API/b/my-bucket/entry-1?ts=$TS"
`.trim();
