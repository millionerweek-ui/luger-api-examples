# LlamaIndex + Luger

LlamaIndex is a framework for RAG and agents over your data; its OpenAILike class connects a third-party API.

Call Luger from LlamaIndex: set the base URL and the API key and keep the rest of your OpenAI-format code. Streaming, tool calls and JSON output are supported.

## Settings

**Python**

```python
# pip install llama-index-llms-openai-like
import os
from llama_index.llms.openai_like import OpenAILike

llm = OpenAILike(
    model="luger-v2",
    api_base="https://luger.ai/v1",
    api_key=os.environ["LUGER_API_KEY"],
    context_window=1048576,
    is_chat_model=True,
    is_function_calling_model=True,
)
print(llm.complete("Explain a race condition in two sentences."))
```

The key comes from the Luger cabinet, the API tab; it starts with `lgr_`.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- is_chat_model defaults to False, which sends the request to /completions, and Luger does not have it. Keep it True.
- context_window defaults to 3,900 tokens: set the real window or the index will trim the context.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/llamaindex?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/llamaindex?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/llamaindex?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the LlamaIndex project: <https://developers.llamaindex.ai/python/framework-api-reference/llms/openai_like/>. Luger is not affiliated with LlamaIndex; names belong to their owners.
