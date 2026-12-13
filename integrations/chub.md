# Chub AI + Luger

Chub AI is a character catalogue with a built-in chat that can run on your own OpenAI-compatible proxy.

Luger in Chub AI: the API URL, key and model id, plus the settings worth checking. Answers without needless refusals, pay per token, no subscription.

## Settings

Where: `Secrets → OpenAI → OpenAI Access API: Reverse Proxy · Configuration → API: OpenAI / Proxy`

| Field in Chub AI | Value |
|---|---|
| Open AI Reverse Proxy | `https://luger.ai/v1` |
| Reverse Proxy Key | `lgr_...` |
| Model | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Enter the address with /v1 and no trailing slash: Chub appends /chat/completions and /models itself.
- The Luger key goes into Reverse Proxy Key, not into the OpenAI key field.
- The model is picked from the Model list: after Check Proxy Chub loads the Luger models, search for luger.
- The request goes from your browser straight to luger.ai; Chub keeps the key in browser storage on your device.
- If streamed replies break off, turn on Legacy Streaming next to Text Streaming.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/chub?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/chub?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/chub?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Chub AI project: <https://docs.chub.ai/docs/the-basics/api-connections>. Luger is not affiliated with Chub AI; names belong to their owners.
