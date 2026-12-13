# TypingMind + Luger

TypingMind is a browser chat interface for working with models through your own API keys.

Add Luger to TypingMind as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Models → Add custom model`

| Field in TypingMind | Value |
|---|---|
| Name | `Luger 2` |
| Model ID | `luger-v2` |
| API Type | `OpenAI Chat Completions API` |
| Endpoint URL | `https://luger.ai/v1/chat/completions` |
| Authentication Type | `API Key via HTTP Header` |
| Header Key | `Authorization` |
| Header Value | `Bearer lgr_...` |
| Context Length | `1048576` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Unlike most clients, TypingMind expects the full address including /chat/completions.
- Requests go straight from the browser. Luger sends the CORS headers a browser needs, so “Test & Save” passes without a proxy.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/typingmind?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/typingmind?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/typingmind?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the TypingMind project: <https://docs.typingmind.com/manage-and-connect-ai-models/chutes-ai>. Luger is not affiliated with TypingMind; names belong to their owners.
