# Vercel AI SDK + Luger

The Vercel AI SDK is a TypeScript library for chats and agents; its openai-compatible provider connects a custom address.

Call Luger from Vercel AI SDK: set the base URL and the API key and keep the rest of your OpenAI-format code. Streaming, tool calls and JSON output are supported.

## Settings

**TypeScript**

```ts
// npm i ai @ai-sdk/openai-compatible
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { generateText } from "ai";

const luger = createOpenAICompatible({
  name: "luger",
  apiKey: process.env.LUGER_API_KEY,
  baseURL: "https://luger.ai/v1",
  includeUsage: true,
});

const { text } = await generateText({
  model: luger("luger-v2"),
  prompt: "Explain a race condition in two sentences.",
});
console.log(text);
```

The key comes from the Luger cabinet, the API tab; it starts with `lgr_`.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- includeUsage: true is needed to get token usage in streams: it is off by default.
- Use the @ai-sdk/openai-compatible provider, not @ai-sdk/openai: the latter talks to the Responses API by default.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/vercel-ai-sdk?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/vercel-ai-sdk?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/vercel-ai-sdk?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Vercel AI SDK project: <https://ai-sdk.dev/providers/openai-compatible-providers>. Luger is not affiliated with Vercel AI SDK; names belong to their owners.
