from app.vectorstore.chroma import get_chroma_collection
from app.config import CHROMA_DIR


def retrieveEmbeddings(embedder,user_query):
    
    query_embedding = embedder.embed([user_query])
    collection = get_chroma_collection(str(CHROMA_DIR))
    
    results = collection.query(
        query_embeddings=query_embedding,
        n_results=5
    )
    return results