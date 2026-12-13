# RisuAI + Luger

RisuAI is an open-source roleplay chat app that comes as a web version, a desktop app and a self-hosted server.

Luger in RisuAI: the API URL, key and model id, plus the settings worth checking. Answers without needless refusals, pay per token, no subscription.

## Settings

Where: `Settings → Chat Bot → Model → Custom API`

| Field in RisuAI | Value |
|---|---|
| URL | `https://luger.ai/v1/chat/completions` |
| Key/Password | `lgr_...` |
| Request Model | `luger-v2` |
| Format | `OpenAI Compatible` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- The full address with /chat/completions works whether Autofill Request URL is on or off.
- The web version sends requests through RisuAI's relay server, so the key passes through it. The desktop app calls luger.ai directly.
- Response Streaming is off by default; turn it on to see the reply appear as it is written.
- Type the model id into Request Model by hand: RisuAI does not load a model list for Custom API.
- Luger passes temperature, top_p, top_k, min_p, repetition penalty, presence and frequency penalty, stop and seed to the model. Other sampler fields are ignored without an error.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/risuai?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/risuai?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/risuai?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the RisuAI project: <https://github.com/kwaroran/Risuai>. Luger is not affiliated with RisuAI; names belong to their owners.
