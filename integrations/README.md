# Luger in your apps: client setup

Luger follows the OpenAI Chat Completions format, so it plugs into anything with a custom base URL or an OpenAI-compatible option. One page per client: the menu path, the fields and the values to paste. 27 clients, checked against each client's own documentation or source on 2026-12-13.

- Address: `https://luger.ai/v1`
- Models: `luger-v1`, `luger-v2`, `luger-v2-pro`
- Key: Luger cabinet, the API tab; it starts with `lgr_`. A new account with a confirmed email gets a welcome balance that the API can spend.

## Roleplay and character chat

| Client | What it is |
|---|---|
| [SillyTavern](sillytavern.md) | SillyTavern is an open-source interface for roleplay and character chat that runs on your own computer or server. |
| [JanitorAI](janitorai.md) | JanitorAI is a character chat site that lets you bring your own model through its Proxy setting. |
| [Chub AI](chub.md) | Chub AI is a character catalogue with a built-in chat that can run on your own OpenAI-compatible proxy. |
| [RisuAI](risuai.md) | RisuAI is an open-source roleplay chat app that comes as a web version, a desktop app and a self-hosted server. |
| [Agnai](agnai.md) | Agnai is an open-source character chat that runs on agnai.chat or on your own server. |
| [KoboldAI Lite](koboldai-lite.md) | KoboldAI Lite is a web interface for stories, adventures and roleplay chat that runs right in the browser. |

## Chat clients

| Client | What it is |
|---|---|
| [Open WebUI](open-webui.md) | Open WebUI is an open-source web interface for chatting with models that you host on your own server or computer. |
| [LibreChat](librechat.md) | LibreChat is an open-source chat interface for teams and self-hosting with support for many providers. |
| [Chatbox](chatbox.md) | Chatbox is a chat client for desktop, mobile and the browser that works with your own API keys. |
| [Cherry Studio](cherry-studio.md) | Cherry Studio is a desktop client for working with many models in one window. |
| [LobeChat](lobechat.md) | LobeChat (LobeHub) is an open-source chat app with agents, plugins and custom providers. |
| [TypingMind](typingmind.md) | TypingMind is a browser chat interface for working with models through your own API keys. |
| [Jan](jan.md) | Jan is an open-source desktop app for local and remote models. |
| [AnythingLLM](anythingllm.md) | AnythingLLM is an app for chatting with your own documents and agents, locally or on a server. |
| [big-AGI](big-agi.md) | big-AGI is an open-source browser chat interface that can compare answers from several models. |

## Code editors and agents

| Client | What it is |
|---|---|
| [Cline](cline.md) | Cline is an open-source coding agent for VS Code that edits files and runs commands with your approval. |
| [Continue](continue.md) | Continue is an open-source assistant for VS Code and JetBrains: chat, edits and an agent inside the editor. |
| [Aider](aider.md) | Aider is a terminal pair programmer that edits code in your git repository and commits the changes. |
| [Zed](zed.md) | Zed is a fast code editor with a built-in agent and support for third-party models. |
| [OpenCode](opencode.md) | OpenCode is an open-source coding agent for the terminal with support for custom providers. |

## SDKs, frameworks and automation

| Client | What it is |
|---|---|
| [OpenAI SDK](openai-sdk.md) | The official OpenAI libraries for Python and Node work with any address that speaks the OpenAI format. |
| [LangChain](langchain.md) | LangChain is a framework for LLM chains and agents; its ChatOpenAI class accepts a custom address. |
| [LlamaIndex](llamaindex.md) | LlamaIndex is a framework for RAG and agents over your data; its OpenAILike class connects a third-party API. |
| [LiteLLM](litellm.md) | LiteLLM is a library and a proxy that put different LLM providers behind one interface. |
| [Vercel AI SDK](vercel-ai-sdk.md) | The Vercel AI SDK is a TypeScript library for chats and agents; its openai-compatible provider connects a custom address. |
| [n8n](n8n.md) | n8n is a workflow automation builder; its AI nodes accept a custom model address. |
| [Obsidian Copilot](obsidian-copilot.md) | Copilot for Obsidian is a plugin that adds a model chat and questions over your notes. |

The same guides on the site, also in Ukrainian and Russian: https://luger.ai/integrations?utm_source=github&utm_medium=repo&utm_campaign=integrations
