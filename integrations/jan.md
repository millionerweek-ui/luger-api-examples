# Jan + Luger

Jan is an open-source desktop app for local and remote models.

Add Luger to Jan as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Settings → Model Providers → Add Provider → Add Custom Provider`

| Field in Jan | Value |
|---|---|
| API type | `OpenAI-compatible` |
| Provider name | `Luger` |
| Base URL | `https://luger.ai/v1` |
| API key | `lgr_...` |
| Models → + | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Without /v1 in the address every request returns 404.
- Jan does not detect model capabilities for custom providers: to use tools, turn on Tools in the model settings (the pencil icon).
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/jan?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/jan?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/jan?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Jan project: <https://docs.jan.ai/desktop/remote-models/custom-endpoint>. Luger is not affiliated with Jan; names belong to their owners.
