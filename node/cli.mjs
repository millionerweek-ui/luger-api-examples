#!/usr/bin/env node
// A one-file terminal chat for Luger (or any OpenAI-compatible endpoint). No dependencies, Node 18+.
//   LUGER_API_KEY=lgr_... node cli.mjs "explain this error" < build.log
//   node cli.mjs --model luger-v2 "write a regex for IPv4"
const args = process.argv.slice(2);
let model = process.env.LUGER_MODEL || "luger";
if (args[0] === "--model") model = args.splice(0, 2)[1];
const base = (process.env.LUGER_BASE_URL || "https://luger.ai/v1").replace(/\/$/, "");
const key = process.env.LUGER_API_KEY;
if (!key || !args.length) {
  console.error('usage: LUGER_API_KEY=lgr_... node cli.mjs [--model id] "question"   (stdin is appended when piped)');
  process.exit(2);
}
let piped = "";
if (!process.stdin.isTTY) for await (const chunk of process.stdin) piped += chunk;
const content = piped ? `${args.join(" ")}\n\n${piped}` : args.join(" ");

const res = await fetch(`${base}/chat/completions`, {
  method: "POST",
  headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
  body: JSON.stringify({ model, stream: true, messages: [{ role: "user", content }] }),
});
if (!res.ok) {
  console.error(`HTTP ${res.status}: ${(await res.text()).slice(0, 400)}`);
  process.exitCode = 1;
}
let buffer = "";
const decoder = new TextDecoder();
for await (const chunk of res.ok ? res.body : []) {
  buffer += decoder.decode(chunk, { stream: true });
  const lines = buffer.split("\n");
  buffer = lines.pop();
  for (const line of lines) {
    const data = line.startsWith("data:") ? line.slice(5).trim() : "";
    if (!data || data === "[DONE]") continue;
    try {
      process.stdout.write(JSON.parse(data).choices?.[0]?.delta?.content ?? "");
    } catch {
      // A keep-alive or a partial line: the next chunk completes it.
    }
  }
}
if (res.ok) process.stdout.write("\n");
