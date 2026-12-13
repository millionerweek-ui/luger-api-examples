# LobeChat + Luger

LobeChat (LobeHub) is an open-source chat app with agents, plugins and custom providers.

Add Luger to LobeChat as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Settings → AI Providers → Add custom provider`

| Field in LobeChat | Value |
|---|---|
| Provider ID | `luger` |
| Provider name | `Luger` |
| Request format | `openai` |
| Proxy URL | `https://luger.ai/v1` |
| API key | `lgr_...` |
| Add model → Model ID | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- An empty reply from the model usually means /v1 is missing from the address.
- The Provider ID cannot be changed after creation: lowercase letters, digits, hyphen and underscore only.
- “Use client request mode” sends requests straight from the browser. It works with Luger, but the key then lives in the browser.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/lobechat?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/lobechat?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/lobechat?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the LobeChat project: <https://lobehub.com/docs/usage/providers>. Luger is not affiliated with LobeChat; names belong to their owners.
