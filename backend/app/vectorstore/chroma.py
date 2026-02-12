import chromadb
from chromadb.config import Settings

def get_chroma_collection(persist_dir: str):
    # client = chromadb.Client(
    #     Settings(
    #         persist_directory=persist_dir
    #         # chroma_db_impl="duckdb+parquet"
    #         )
        
    # )
    client = chromadb.PersistentClient(path=persist_dir)


    return client.get_or_create_collection(
        name="netflix_knowledge",
        embedding_function=None
    )