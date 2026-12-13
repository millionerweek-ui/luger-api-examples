# SillyTavern + Luger

SillyTavern is an open-source interface for roleplay and character chat that runs on your own computer or server.

Luger in SillyTavern: the API URL, key and model id, plus the settings worth checking. Answers without needless refusals, pay per token, no subscription.

## Settings

Where: `API Connections → API: Chat Completion → Chat Completion Source: Custom (OpenAI-compatible)`

| Field in SillyTavern | Value |
|---|---|
| Custom Endpoint (Base URL) | `https://luger.ai/v1` |
| Custom API Key | `lgr_...` |
| Enter a Model ID | `luger-v2` |

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- Enter the address without /chat/completions and without a trailing slash: SillyTavern adds that path itself.
- After Connect the model list shows up under Available Models. Pick a model yourself: with the field empty SillyTavern takes the first one in the list.
- Requests are sent by the SillyTavern server process on your machine, not by the browser.
- The Streaming checkbox in the AI Response Configuration panel turns on token-by-token output.
- Luger passes temperature, top_p, top_k, min_p, repetition penalty, presence and frequency penalty, stop and seed to the model. Other sampler fields are ignored without an error.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/sillytavern?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/sillytavern?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/sillytavern?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the SillyTavern project: <https://docs.sillytavern.app/usage/api-connections/openai/>. Luger is not affiliated with SillyTavern; names belong to their owners.
