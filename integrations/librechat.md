# LibreChat + Luger

LibreChat is an open-source chat interface for teams and self-hosting with support for many providers.

Add Luger to LibreChat as an OpenAI-compatible provider: base URL, API key and model id, step by step. One balance, pay per token, no subscription.

## Settings

Where: `librechat.yaml → endpoints.custom`

**librechat.yaml**

```yaml
endpoints:
  custom:
    - name: 'Luger'
      apiKey: '${LUGER_API_KEY}'
      baseURL: 'https://luger.ai/v1'
      models:
        default: ['luger-v2', 'luger-v1', 'luger-v2-pro']
        fetch: false
      titleConvo: true
      titleModel: 'luger-v1'
      modelDisplayLabel: 'Luger'
```

**.env**

```text
LUGER_API_KEY=lgr_...
```

Replace `lgr_...` with your own key: Luger cabinet, the API tab.

## Models

- `luger-v1`: fast and cheap
- `luger-v2`: the main one: long context, tools, image input
- `luger-v2-pro`: the strongest; it does not take images

## Worth checking

- The block goes into your librechat.yaml; keep the version line at the top of the file as your LibreChat release has it.
- Restart LibreChat after editing the file. With Docker, mount the file at /app/librechat.yaml through docker-compose.override.yml.
- To have every user enter their own key in the chat window, set apiKey: 'user_provided'.
- A 401 reply means the key was pasted incompletely or has been revoked. A 402 reply means the balance cannot cover the reply limit you set.

Full guide with questions and answers: [English](https://luger.ai/integrations/librechat?lang=en&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [Українською](https://luger.ai/integrations/librechat?lang=uk&utm_source=github&utm_medium=repo&utm_campaign=integrations) · [На русском](https://luger.ai/integrations/librechat?lang=ru&utm_source=github&utm_medium=repo&utm_campaign=integrations)

Checked on 2026-12-13 against the LibreChat project: <https://www.librechat.ai/docs/quick_start/custom_endpoints>. Luger is not affiliated with LibreChat; names belong to their owners.
