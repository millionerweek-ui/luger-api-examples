# big-AGI + Luger

big-AGI is an open-source browser chat interface that can compare answers from several models.

Add Luger to big-AGI as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Models (Ctrl + Shift + M) → Add → OpenAI → Advanced`

| Field in big-AGI | Value |
|---|---|
| API Endpoint | `https://luger.ai/v1` |
| API Key | `lgr_...` |
| Models | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- After entering the address and the key press Models: big-AGI reads the list itself and shows luger-v1, luger-v2 and luger-v2-pro.
- By default requests pass through big-AGI servers. “Connect from browser” sends them directly; that works with Luger.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/big-agi?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/big-agi?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/big-agi?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the big-AGI project: <https://big-agi.com/docs/connect-custom-endpoints>. Luger is not affiliated with big-AGI; names belong to their owners.
