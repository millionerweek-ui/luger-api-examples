# Aider + Luger

Aider is a terminal pair programmer that edits code in your git repository and commits the changes.

Run Aider on Luger models through the OpenAI-compatible API: base URL, key, model id, context and output limits. Streaming and tool calls are supported.

## Settings

**bash / zsh**

```bash
export OPENAI_API_BASE=https://luger.ai/v1
export OPENAI_API_KEY=lgr_...
aider --model openai/luger-v2
```

**.aider.model.metadata.json**

```json
{
  "openai/luger-v2": {
    "max_input_tokens": 1048576,
    "max_output_tokens": 32768,
    "litellm_provider": "openai",
    "mode": "chat"
  }
}
```

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- The openai/ prefix before the model name is required: Aider uses it to pick the protocol.
- The “Unknown context window size and costs” warning is expected. A .aider.model.metadata.json file in the repository root sets the limits and removes it.
- On Windows set the variables with setx and restart the terminal.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/aider?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/aider?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/aider?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Aider project: <https://aider.chat/docs/llms/openai-compat.html>. Luger is not affiliated with Aider; names belong to their owners.
