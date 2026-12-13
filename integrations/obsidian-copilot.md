# Obsidian Copilot + Luger

Copilot for Obsidian is a plugin that adds a model chat and questions over your notes.

Call Luger from Obsidian Copilot: set the base URL and the API key and keep the rest of your OpenAI-format code. Streaming, tool calls and JSON output are supported.

## Settings

Where: `Settings → Copilot → BYOK → Add a provider → Add a custom provider`

| Field in Obsidian Copilot | Value |
|---|---|
| Base URL | `https://luger.ai/v1` |
| API key | `lgr_...` |
| Model ID | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Leave “Enable CORS” off: Luger sends the headers a browser needs, and turning the switch on disables streaming.
- In plugin versions before V4 this was “Add Custom Model” with the “3rd party (openai-format)” provider.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/obsidian-copilot?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/obsidian-copilot?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/obsidian-copilot?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Obsidian Copilot project: <https://docs.obsidiancopilot.com/llm-providers/>. Luger is not affiliated with Obsidian Copilot; names belong to their owners.
