# Agnai + Luger

Agnai is an open-source character chat that runs on agnai.chat or on your own server.

Luger in Agnai: the API URL, key and model id, plus the settings worth checking. Answers without needless refusals, pay per token, no subscription.

## Settings

Where: `Presets → Service → + New → Custom → OpenAI Compatible`

| Field in Agnai | Value |
|---|---|
| Label | `Luger` |
| URL | `https://luger.ai/v1` |
| API Key | `lgr_...` |
| Request Format | `OpenAI Compat (Chat)` |
| Manual Model ID | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Agnai appends /chat/completions itself, so the address with /v1 is enough.
- Set the model with the Model button in the preset: pick it from the list or type it into Manual Model ID and press Confirm.
- Requests are sent by the Agnai server, not by the browser. Test Connection checks the address and the key before the first message.
- Stream Response on the preset's General tab turns on token-by-token output.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/agnai?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/agnai?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/agnai?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Agnai project: <https://github.com/agnaistic/agnai>. Luger is not affiliated with Agnai; names belong to their owners.
