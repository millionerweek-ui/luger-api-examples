"""JSON output against Luger: ask for an object and parse it."""
import json
import os

from openai import OpenAI

client = OpenAI(base_url="https://luger.ai/v1", api_key=os.environ["LUGER_API_KEY"])
done = client.chat.completions.create(
    model="luger-v2",
    response_format={"type": "json_object"},
    messages=[
        {"role": "system", "content": "Reply with one JSON object: {\"severity\": \"low|medium|high\", \"reason\": string}."},
        {"role": "user", "content": "A login form builds its SQL query by string concatenation."},
    ],
)
verdict = json.loads(done.choices[0].message.content)
print(verdict["severity"], "-", verdict["reason"])
print("tokens:", done.usage.prompt_tokens, "in,", done.usage.completion_tokens, "out")
