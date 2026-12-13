# LiteLLM + Luger

LiteLLM is a library and a proxy that put different LLM providers behind one interface.

Call Luger from LiteLLM: set the base URL and the API key and keep the rest of your OpenAI-format code. Streaming, tool calls and JSON output are supported.

## Settings

**Python SDK**

```python
import os
import litellm

reply = litellm.completion(
    model="openai/luger-v2",
    api_base="https://luger.ai/v1",
    api_key=os.environ["LUGER_API_KEY"],
    messages=[{"role": "user", "content": "Explain a race condition in two sentences."}],
)
print(reply.choices[0].message.content)
```

**proxy config.yaml**

```yaml
model_list:
  - model_name: luger-v2
    litellm_params:
      model: openai/luger-v2
      api_base: https://luger.ai/v1
      api_key: os.environ/LUGER_API_KEY
```

The key comes from the Luger cabinet, the API tab; it starts with `lgr_`.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- The openai/ prefix in the model name tells LiteLLM which protocol to speak; the model id itself is luger-v2.
- api_base must end in /v1. A Not Found error almost always means /v1 is missing or something extra was appended.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/litellm?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/litellm?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/litellm?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the LiteLLM project: <https://docs.litellm.ai/docs/providers/openai_compatible>. Luger is not affiliated with LiteLLM; names belong to their owners.
