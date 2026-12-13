# OpenCode + Luger

OpenCode is an open-source coding agent for the terminal with support for custom providers.

Run OpenCode on Luger models through the OpenAI-compatible API: base URL, key, model id, context and output limits. Streaming and tool calls are supported.

## Settings

**opencode.json**

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "luger": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Luger",
      "options": {
        "baseURL": "https://luger.ai/v1",
        "apiKey": "{env:LUGER_API_KEY}"
      },
      "models": {
        "luger-v2": {
          "name": "Luger 2",
          "limit": { "context": 1048576, "output": 32768 }
        }
      }
    }
  }
}
```

The key comes from the Luger cabinet, the API tab; it starts with `lgr_`.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Set the LUGER_API_KEY environment variable to your key before launch, then pick Luger 2 in the model list.
- This is the V1 config format. The OpenCode V2 docs describe a new schema, and according to the migration page this format stays supported.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/opencode?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/opencode?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/opencode?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the OpenCode project: <https://opencode.ai/docs/providers/>. Luger is not affiliated with OpenCode; names belong to their owners.
