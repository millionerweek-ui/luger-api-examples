# Luger AI — API examples

[Luger](https://luger.ai) is an AI chat without needless refusals and without a subscription. Its API follows the OpenAI Chat Completions format, so the official OpenAI SDKs, Cursor, Continue and most tools work unchanged: set the base URL to `https://luger.ai/v1` and use a Luger key.

- Base URL: `https://luger.ai/v1`
- Endpoint: `POST /chat/completions` (streaming, tool calls, JSON output)
- Model id: `luger` (routes to the current default); explicit ids are listed at https://luger.ai/developers
- Key: Cabinet → Create key. Starts with `lgr_`, shown once. Set a monthly cap per key.
- Billing: per token from the same balance as the chat, no subscription. Prices at https://luger.ai/pricing

## Addresses

The address picks the model, so apps that only ask for a base URL need nothing else:

| Base URL | Model | Use it for |
|---|---|---|
| `https://luger.ai/v1` | Luger1, or the id in the `model` field | the cheapest replies |
| `https://luger.ai/v2` | Luger2 | code, tool calls, images as input |
| `https://luger.ai/v2-pro` | Luger2 Pro | hard problems |

Under `/v2` and `/v2-pro` the `model` field is ignored. The old way still works: `/v1` with `luger-v2` in the `model` field is Luger2.

## Quick check

```bash
export LUGER_API_KEY=lgr_...
bash curl.sh
```

## Python

```bash
pip install openai
python python/chat.py
```

## Node

```bash
npm install openai
node node/chat.mjs
```

## More examples

| File | What it shows |
|---|---|
| `python/tools.py` | Tool calling: the model requests a function, your code runs it, the model answers |
| `python/json_output.py` | JSON output with `response_format`, plus the token usage of the call |
| `node/cli.mjs` | A one-file terminal chat with no dependencies; pipe a log or a diff into it |

```bash
node node/cli.mjs "why does this build fail?" < build.log
git diff | node node/cli.mjs --model luger-v2 "review this diff for bugs"
```

## Before you spend anything

- [Token counter](https://luger.ai/token-counter): tokens and price of any text, counted in your browser.
- [Cost calculator](https://luger.ai/ai-cost-calculator): a month of pay-per-use against a $20 subscription.
- [Answer examples](https://luger.ai/examples): what the model replies on security, code, money and writing.

## Client setup

Luger works as a custom OpenAI-compatible provider in 27 clients. Each page lists the menu path, the fields and the values to paste: [integrations/](integrations/README.md).

- Roleplay and character chat: [SillyTavern](integrations/sillytavern.md), [JanitorAI](integrations/janitorai.md), [Chub AI](integrations/chub.md), [RisuAI](integrations/risuai.md), [Agnai](integrations/agnai.md), [KoboldAI Lite](integrations/koboldai-lite.md)
- Chat clients: [Open WebUI](integrations/open-webui.md), [LibreChat](integrations/librechat.md), [Chatbox](integrations/chatbox.md), [Cherry Studio](integrations/cherry-studio.md), [LobeChat](integrations/lobechat.md), [TypingMind](integrations/typingmind.md), [Jan](integrations/jan.md), [AnythingLLM](integrations/anythingllm.md), [big-AGI](integrations/big-agi.md)
- Code editors and agents: [Cline](integrations/cline.md), [Continue](integrations/continue.md), [Aider](integrations/aider.md), [Zed](integrations/zed.md), [OpenCode](integrations/opencode.md)
- SDKs and automation: [OpenAI SDK](integrations/openai-sdk.md), [LangChain](integrations/langchain.md), [LlamaIndex](integrations/llamaindex.md), [LiteLLM](integrations/litellm.md), [Vercel AI SDK](integrations/vercel-ai-sdk.md), [n8n](integrations/n8n.md), [Obsidian Copilot](integrations/obsidian-copilot.md)

## Prompt library

180 ready-to-use prompts in 30 topics: résumé, cover letter, business email, code review, SQL, Python, Excel, studying, teaching, HR, marketing, presentations, Telegram, SEO, ads, sales, support, security and more. Square brackets mark what you replace. They work in any AI chat.

- [Українською](prompts/prompts-uk.md)
- [На русском](prompts/prompts-ru.md)
- [In English](prompts/prompts-en.md)

On the site each prompt has a button that opens the chat with the text already typed: [luger.ai/prompts](https://luger.ai/prompts).

## Free browser tools

Nothing is uploaded: each one runs in your browser. The full list is at [luger.ai/tools](https://luger.ai/tools).

- [JWT decoder](https://luger.ai/jwt-decoder): header, payload, dates and warnings such as `alg: none` or a missing `exp`.
- [Hash generator](https://luger.ai/hash-generator): MD5, SHA-1, SHA-256, SHA-384 and SHA-512 of text or a file, with checksum comparison.
- [Password generator](https://luger.ai/password-generator): random passwords with strength in bits.
- [Character counter](https://luger.ai/character-counter): characters, words and limits of popular platforms.

## Cursor / Continue

Settings → Models → OpenAI compatible: base URL `https://luger.ai/v1`, API key `lgr_...`, model `luger`. Chat Completions only; the Responses API is not served.

## Limits

Context up to 1,048,576 tokens per request, output up to 32,768 tokens; see https://luger.ai/developers for the live numbers and the per-model table.
