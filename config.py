import os
from dotenv import load_dotenv

# load .env file
load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GEOAPIFY_API_KEY = os.getenv("GEOAPIFY_API_KEY")
AVIATIONSTACK_API_KEY = os.getenv("AVIATIONSTACK_API_KEY")


class _FallbackLLM:
    def invoke(self, prompt):
        class _Response:
            content = (
                "[Fallback LLM] langchain_groq not installed or GROQ_API_KEY not configured. "
                "Itinerary generation is disabled."
            )

        return _Response()


try:
    from langchain_groq import ChatGroq
except ModuleNotFoundError:
    ChatGroq = None


if ChatGroq is not None and GROQ_API_KEY:
    llm = ChatGroq(
        api_key=GROQ_API_KEY,
        model="llama-3.1-8b-instant",
        temperature=0
    )
else:
    if ChatGroq is None:
        print("WARNING: 'langchain_groq' is not installed. Install with 'pip install langchain-groq'.")
    elif not GROQ_API_KEY:
        print("WARNING: GROQ_API_KEY is not set in .env. Itinerary generation will use fallback.")
    llm = _FallbackLLM()
