# Cherry Studio + Luger

Cherry Studio is a desktop client for working with many models in one window.

Add Luger to Cherry Studio as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `Settings → Model Provider → Add Provider → Add Custom Provider`

| Field in Cherry Studio | Value |
|---|---|
| Provider Name | `Luger` |
| Base URL (OpenAI) | `https://luger.ai/v1` |
| API Key | `lgr_...` |
| Add Model → Model ID | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- The “Request path” line under the address should read https://luger.ai/v1/chat/completions.
- Only models you add show up in the selector: press Sync models or add the id through Add Model.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/cherry-studio?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/cherry-studio?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/cherry-studio?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the Cherry Studio project: <https://cherryai.com.cn/docs/zh-cn/pre-basic/providers/zi-ding-yi-fu-wu-shang/>. Luger is not affiliated with Cherry Studio; names belong to their owners.
