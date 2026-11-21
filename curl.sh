#!/usr/bin/env bash
# A streamed one-word reply; spends balance like any call.
set -euo pipefail
: "${LUGER_API_KEY:?set LUGER_API_KEY=lgr_...}"
curl https://luger.ai/v1/chat/completions \
  -H "Authorization: Bearer $LUGER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"luger","messages":[{"role":"user","content":"Reply with one word: ready."}],"stream":true}'
