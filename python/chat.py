"""Streamed chat completion against Luger with the official OpenAI SDK."""
import os
from openai import OpenAI

client = OpenAI(base_url="https://luger.ai/v1", api_key=os.environ["LUGER_API_KEY"])
stream = client.chat.completions.create(
    model="luger",
    messages=[{"role": "user", "content": "Write a pure function that parses an ISO date."}],
    stream=True,
)
for part in stream:
    print(part.choices[0].delta.content or "", end="", flush=True)
print()
