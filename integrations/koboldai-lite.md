# KoboldAI Lite + Luger

KoboldAI Lite is a web interface for stories, adventures and roleplay chat that runs right in the browser.

Luger in KoboldAI Lite: the API URL, key and model id, plus the settings worth checking. Answers without needless refusals, pay per token, no subscription.

## Settings

Where: `AI → Select your AI provider → OpenAI Compatible API`

| Field in KoboldAI Lite | Value |
|---|---|
| OpenAI API URL | `https://luger.ai/v1` |
| API Key (Required) | `lgr_...` |
| Model Choice | `luger-v2` |
| Mode | `Chat-Completions` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Fetch loads the Luger model list; Custom lets you type the id by hand.
- Use the Chat-Completions mode: Luger has no Text-Completions or Responses endpoints.
- Leave Use CORS Proxy off: Luger accepts requests straight from the browser, and with the box ticked the request and the key go through a third-party server.
- There is no need for Non-Standard Fields: Luger simply ignores the extra ones.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/koboldai-lite?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/koboldai-lite?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/koboldai-lite?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the KoboldAI Lite project: <https://github.com/LostRuins/lite.koboldai.net>. Luger is not affiliated with KoboldAI Lite; names belong to their owners.
