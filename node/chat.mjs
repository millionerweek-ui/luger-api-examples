// Streamed chat completion against Luger with the official OpenAI SDK.
// Use chat.completions, not responses.create.
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://luger.ai/v1", apiKey: process.env.LUGER_API_KEY });
const stream = await client.chat.completions.create({
  model: "luger",
  messages: [{ role: "user", content: "Write a pure function that parses an ISO date." }],
  stream: true,
});
for await (const part of stream) process.stdout.write(part.choices[0]?.delta?.content ?? "");
process.stdout.write("\n");
