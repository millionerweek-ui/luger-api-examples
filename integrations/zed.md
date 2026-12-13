# Zed + Luger

Zed is a fast code editor with a built-in agent and support for third-party models.

Run Zed on Luger models through the OpenAI-compatible API: base URL, key, model id, context and output limits. Streaming and tool calls are supported.

## Settings

Where: `agent: open settings → LLM Providers → Add Provider`

**settings.json**

```json
{
  "language_models": {
    "openai_compatible": {
      "luger": {
        "api_url": "https://luger.ai/v1",
        "available_models": [
          { "name": "luger-v2", "display_name": "Luger 2", "max_tokens": 1048576 }
        ]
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

- The key is not kept in settings.json: enter it in the provider dialog or set the LUGER_API_KEY environment variable (the name is built from the provider id).
- In Zed, max_tokens is the context window, not the reply length.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/zed?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/zed?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/zed?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Zed project: <https://zed.dev/docs/ai/use-api-access>. Luger is not affiliated with Zed; names belong to their owners.
