# AnythingLLM + Luger

AnythingLLM is an app for chatting with your own documents and agents, locally or on a server.

Add Luger to AnythingLLM as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Settings → AI Providers → LLM → LLM Provider: Generic OpenAI`

| Field in AnythingLLM | Value |
|---|---|
| LLM Provider | `Generic OpenAI` |
| Base URL | `https://luger.ai/v1` |
| API Key | `lgr_...` |
| Selected Model | `luger-v2` |
| Model context window | `1048576` |
| Max Tokens | `4096` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Max Tokens defaults to 1024, which cuts long replies short. Raise it, but remember: the higher the limit, the more balance is held before each call.
- Base URL is the API root with /v1, not the full /chat/completions address.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/anythingllm?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/anythingllm?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/anythingllm?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the AnythingLLM project: <https://docs.anythingllm.com/setup/llm-configuration/cloud/openai-generic>. Luger is not affiliated with AnythingLLM; names belong to their owners.
