import sys
import os

# add project root to python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from config import llm


def get_airport_code_llm(city):

    prompt = f"""
Return the IATA airport code for the main airport of this city.

City: {city}

Rules:
- Only return the 3 letter airport code
- Do not add explanation
Example output: DEL
"""

    response = llm.invoke(prompt)

    code = response.content.strip().upper()

    if len(code) == 3:
        return code

    return None


if __name__ == "__main__":

    print("Delhi →", get_airport_code_llm("Delhi"))
    print("Kathmandu →", get_airport_code_llm("Kathmandu"))
    print("Goa →", get_airport_code_llm("Goa"))