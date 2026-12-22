import assert from "node:assert/strict";
import { type ChildProcess, spawn } from "node:child_process";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { decode, encode } from "gpt-tokenizer/encoding/o200k_base";

// Runs against the production build, so `pnpm build` has to run first.
const port = process.env.SMOKE_TEST_PORT ?? "3123";
const url = `http://127.0.0.1:${port}/`;

// The default text of the input field and its o200k_base token ids.
const defaultText = "How are you today?";
const defaultTokenIDs = [5299, 553, 481, 4044, 30];

let server: ChildProcess;

before(async () => {
  server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", port],
    { stdio: "inherit" },
  );
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error("next start exited early. Did you run `pnpm build`?");
    }
    try {
      await fetch(url);
      return;
    } catch {
      await sleep(200);
    }
  }
  throw new Error("Server did not start within 30 seconds");
});

after(async () => {
  if (server.exitCode === null) {
    const exited = once(server, "exit");
    server.kill();
    await exited;
  }
});

test("tokenizer returns the expected o200k_base token ids", () => {
  assert.deepEqual(encode(defaultText), defaultTokenIDs);
});

test("decoding the token ids restores the text", () => {
  const text = "Grüße aus Berlin 👋 – const x = 42;";
  assert.equal(decode(encode(text)), text);
});

test("home page renders the tokenized default text", async () => {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes("LLM Tokens Playground"), "heading is missing");
  assert.ok(
    html.includes(JSON.stringify(defaultTokenIDs)),
    "token ids are missing",
  );
});
