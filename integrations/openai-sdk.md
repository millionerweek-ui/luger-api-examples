# OpenAI SDK + Luger

The official OpenAI libraries for Python and Node work with any address that speaks the OpenAI format.

Call Luger from OpenAI SDK: set the base URL and the API key and keep the rest of your OpenAI-format code. Streaming, tool calls and JSON output are supported.

## Settings

**Python**

```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://luger.ai/v1", api_key=os.environ["LUGER_API_KEY"])
stream = client.chat.completions.create(
    model="luger-v2",
    messages=[{"role": "user", "content": "Write a pure function that deduplicates a list."}],
    stream=True,
)
for part in stream:
    if part.choices:
        print(part.choices[0].delta.content or "", end="")
```

**Node**

```js
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://luger.ai/v1", apiKey: process.env.LUGER_API_KEY });
const stream = await client.chat.completions.create({
  model: "luger-v2",
  messages: [{ role: "user", content: "Write a pure function that deduplicates a list." }],
  stream: true,
});
for await (const part of stream) process.stdout.write(part.choices[0]?.delta?.content ?? "");
```

The key comes from the Luger cabinet, the API tab; it starts with `lgr_`.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Call chat.completions.create. The library READMEs now lead with responses.create, and Luger does not have that endpoint.
- Instead of the arguments you can set the OPENAI_BASE_URL and OPENAI_API_KEY environment variables.
- Keep the key in an environment variable on the server, not in page code.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/openai-sdk?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/openai-sdk?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/openai-sdk?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the OpenAI SDK project: <https://github.com/openai/openai-python>. Luger is not affiliated with OpenAI SDK; names belong to their owners.
