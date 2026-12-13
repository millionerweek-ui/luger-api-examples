# Continue + Luger

Continue is an open-source assistant for VS Code and JetBrains: chat, edits and an agent inside the editor.

Run Continue on Luger models through the OpenAI-compatible API: base URL, key, model id, context and output limits. Streaming and tool calls are supported.

## Settings

Where: `config.yaml → models`

**config.yaml**

```yaml
name: Luger
version: 1.0.0
schema: v1
models:
  - name: Luger 2
    provider: openai
    model: luger-v2
    apiBase: https://luger.ai/v1
    apiKey: lgr_...
    roles:
      - chat
      - edit
      - apply
    capabilities:
      - tool_use
    defaultCompletionOptions:
      contextLength: 1048576
      maxTokens: 32768
```

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Agent mode needs the tool_use capability. Continue does not detect it for an unfamiliar model id, so keep the capabilities line.
- The address ends in /v1, with no /chat/completions.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/continue?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/continue?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/continue?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Continue project: <https://docs.continue.dev/customize/model-providers/top-level/openai>. Luger is not affiliated with Continue; names belong to their owners.
