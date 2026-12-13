# JanitorAI + Luger

JanitorAI is a character chat site that lets you bring your own model through its Proxy setting.

Luger in JanitorAI: the API URL, key and model id, plus the settings worth checking. Answers without needless refusals, pay per token, no subscription.

## Settings

Where: `API Settings → Proxy → Add Configuration`

| Field in JanitorAI | Value |
|---|---|
| Config Name | `Luger` |
| Proxy URL | `https://luger.ai/v1/chat/completions` |
| API key | `lgr_...` |
| Model | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Enter the Proxy URL in full, with /chat/completions, no spaces and no trailing slash: JanitorAI posts to exactly this string.
- Refresh the page after saving: JanitorAI applies a new proxy address only after a reload.
- JanitorAI reshuffles this menu now and then: the button may read Add Configuration or + New, the model field Model or Model Name. The values stay the same.
- The request goes from your browser straight to luger.ai. The key is required: JanitorAI will not send a request without one.
- PROXY ERROR 402 means the balance cannot cover a reply of the length you allow: lower the reply token limit in the generation settings.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/janitorai?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/janitorai?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/janitorai?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the JanitorAI project: <https://help.janitorai.com/en/article/tldr-quickstart-proxy-instructions-1x0fptu/>. Luger is not affiliated with JanitorAI; names belong to their owners.
