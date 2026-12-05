"""Tool calling against Luger: the model asks for a function, your code runs it, the model answers."""
import json
import os

from openai import OpenAI

client = OpenAI(base_url="https://luger.ai/v1", api_key=os.environ["LUGER_API_KEY"])

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "port_owner",
            "description": "Return the service that usually listens on a TCP port.",
            "parameters": {
                "type": "object",
                "properties": {"port": {"type": "integer"}},
                "required": ["port"],
            },
        },
    }
]
KNOWN = {22: "ssh", 80: "http", 443: "https", 5432: "postgresql", 6379: "redis"}


def port_owner(port: int) -> str:
    return KNOWN.get(port, "unknown")


messages = [{"role": "user", "content": "What usually listens on ports 5432 and 6379?"}]
first = client.chat.completions.create(model="luger-v2", messages=messages, tools=TOOLS)
reply = first.choices[0].message
messages.append(reply)

for call in reply.tool_calls or []:
    args = json.loads(call.function.arguments)
    messages.append({"role": "tool", "tool_call_id": call.id, "content": port_owner(**args)})

final = client.chat.completions.create(model="luger-v2", messages=messages, tools=TOOLS)
print(final.choices[0].message.content)
