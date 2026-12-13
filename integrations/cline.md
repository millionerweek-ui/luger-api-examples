# Cline + Luger

Cline is an open-source coding agent for VS Code that edits files and runs commands with your approval.

Run Cline on Luger models through the OpenAI-compatible API: base URL, key, model id, context and output limits. Streaming and tool calls are supported.

## Settings

Where: `Cline → Settings → API Provider → OpenAI Compatible`

| Field in Cline | Value |
|---|---|
| API Provider | `OpenAI Compatible` |
| Base URL | `https://luger.ai/v1` |
| API Key | `lgr_...` |
| Model ID | `luger-v2` |
| Context Window | `1048576` |
| Max Output Tokens | `32768` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- If Plan and Act are configured separately, fill in both.
- Cline cannot discover the context window and the output limit by itself: enter them under Model Configuration.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/cline?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/cline?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/cline?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Cline project: <https://docs.cline.bot/provider-config/openai-compatible>. Luger is not affiliated with Cline; names belong to their owners.
