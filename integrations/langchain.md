# LangChain + Luger

LangChain is a framework for LLM chains and agents; its ChatOpenAI class accepts a custom address.

Call Luger from LangChain: set the base URL and the API key and keep the rest of your OpenAI-format code. Streaming, tool calls and JSON output are supported.

## Settings

**Python**

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="luger-v2",
    base_url="https://luger.ai/v1",
    api_key=os.environ["LUGER_API_KEY"],
    stream_usage=True,
)
print(llm.invoke("Explain a race condition in two sentences.").content)
```

**JavaScript**

```js
import { ChatOpenAI } from "@langchain/openai";

const llm = new ChatOpenAI({
  model: "luger-v2",
  apiKey: process.env.LUGER_API_KEY,
  configuration: { baseURL: "https://luger.ai/v1" },
});
console.log((await llm.invoke("Explain a race condition in two sentences.")).content);
```

The key comes from the Luger cabinet, the API tab; it starts with `lgr_`.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- OpenAI built-in tools and the reasoning parameter switch ChatOpenAI to the Responses API, which Luger does not have. Your own tools (bind_tools) go through Chat Completions.
- In Python, token usage in streams is off by default with a custom address: stream_usage=True brings it back.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/langchain?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/langchain?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/langchain?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the LangChain project: <https://docs.langchain.com/oss/python/integrations/chat/openai>. Luger is not affiliated with LangChain; names belong to their owners.
