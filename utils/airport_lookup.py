from utils.airport_llm_lookup import get_airport_code_llm


def get_airport_code(city):

    # if already code
    if len(city) == 3 and city.isalpha():
        return city.upper()

    # try LLM
    code = get_airport_code_llm(city)

    if code:
        return code

    print("Airport lookup failed")
    return None