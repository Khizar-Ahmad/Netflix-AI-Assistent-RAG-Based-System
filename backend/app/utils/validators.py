import re
from fastapi import HTTPException

MIN_QUERY_LENGTH = 3
MAX_QUERY_LENGTH = 500

def validate_and_clean_query(query: str) -> str:
    if not query:
        raise HTTPException(status_code=400, detail="Query is required.")

    # Remove extra spaces
    query = query.strip()
    query = re.sub(r"\s+", " ", query)

    if len(query) < MIN_QUERY_LENGTH:
        raise HTTPException(status_code=400, detail="Query too short.")

    if len(query) > MAX_QUERY_LENGTH:
        raise HTTPException(status_code=400, detail="Query too long.")

    return query