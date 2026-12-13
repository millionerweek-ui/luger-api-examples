# n8n + Luger

n8n is a workflow automation builder; its AI nodes accept a custom model address.

Call Luger from n8n: set the base URL and the API key and keep the rest of your OpenAI-format code. Streaming, tool calls and JSON output are supported.

## Settings

Where: `Credentials → Custom Model Endpoint, node: Custom Endpoint Chat Model`

| Field in n8n | Value |
|---|---|
| Authentication | `Bearer Token` |
| API Key | `lgr_...` |
| Base URL | `https://luger.ai/v1` |
| Model | `By ID → luger-v2` |
| API Format | `Chat Completions` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- The node appends /chat/completions and /models by itself: the address must end in /v1, otherwise you get a 404.
- Older n8n versions do not have this node. Then use the OpenAI credential, change Base URL to the Luger address, turn off “Use Responses API” in the OpenAI Chat Model node and enter the model by ID.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/n8n?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/n8n?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/n8n?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the n8n project: <https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatcustomendpoint/>. Luger is not affiliated with n8n; names belong to their owners.
