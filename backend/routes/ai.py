import os, httpx
from fastapi import APIRouter
from ..schemas import ChatIn, ChatOut

router = APIRouter(prefix="/ai", tags=["ai"])

@router.post("/chat", response_model=ChatOut)
async def chat(payload: ChatIn):
    # If OpenAI key exists, use it; else return a helpful mock.
    key = os.getenv("OPENAI_API_KEY")
    if not key:
        return ChatOut(
            reply=f"(mock) You said: “{payload.message}”. "
                  f"Configure OPENAI_API_KEY to enable real responses.",
            provider="mock"
        )
    async with httpx.AsyncClient(timeout=30) as client:
        r = await client.post(
            "https://api.openai.com/v1/chat/completions",
            headers={"Authorization": f"Bearer {key}"},
            json={
                "model": "gpt-4o-mini",
                "messages": [
                    {"role": "system", "content": "You are OMNIRA, a concise workplace assistant."},
                    {"role": "user", "content": payload.message},
                ],
            },
        )
        r.raise_for_status()
        data = r.json()
        return ChatOut(reply=data["choices"][0]["message"]["content"], provider="openai:gpt-4o-mini")