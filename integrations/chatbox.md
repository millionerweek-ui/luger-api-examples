# Chatbox + Luger

Chatbox is a chat client for desktop, mobile and the browser that works with your own API keys.

Add Luger to Chatbox as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Settings → Model Provider → Add`

| Field in Chatbox | Value |
|---|---|
| Name | `Luger` |
| API Mode | `OpenAI API Compatible` |
| API Host | `https://luger.ai/v1` |
| API Key | `lgr_...` |
| Models | `Fetch → luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Leave API Path empty. The Preview line should read https://luger.ai/v1/chat/completions.
- You do not need “Improve Network Compatibility”: with it on, the web version sends requests and the key through a Chatbox relay.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/chatbox?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/chatbox?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/chatbox?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Chatbox project: <https://docs.chatboxai.app/en/guides/providers>. Luger is not affiliated with Chatbox; names belong to their owners.
