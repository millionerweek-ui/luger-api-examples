# Open WebUI + Luger

Open WebUI is an open-source web interface for chatting with models that you host on your own server or computer.

Add Luger to Open WebUI as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Settings → Connections → + → OpenAI-Compatible (Chat Completions)`

| Field in Open WebUI | Value |
|---|---|
| URL | `https://luger.ai/v1` |
| API Key | `lgr_...` |
| Model IDs | `luger-v2, luger-v1, luger-v2-pro` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Open WebUI loads the model list by itself. The Model IDs field keeps only the ids you name: without it the list also shows the embedding models.
- Verify Connection only checks the model list. The balance is checked by the first message.
- Requests go out from the Open WebUI server, so the server needs internet access to luger.ai.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/open-webui?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/open-webui?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/open-webui?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Open WebUI project: <https://docs.openwebui.com/getting-started/quick-start/connect-a-provider/starting-with-openai-compatible>. Luger is not affiliated with Open WebUI; names belong to their owners.
