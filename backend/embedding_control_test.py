# from chromadb.config import Settings
# import chromadb
# import os

# path = os.path.abspath("debug_db")

# client = chromadb.PersistentClient(
#     path=path,
#     settings=Settings(anonymized_telemetry=False)
# )

# collection = client.get_or_create_collection(
#     name="test_collection",
#     embedding_function=None
# )
# print('Before')
# collection.upsert(
#     ids=["1"],
#     documents=["hello world"],
#     embeddings=[[0.1] * 384]
# )

# print("DONE")

import chromadb
from chromadb.config import Settings

client = chromadb.PersistentClient(
    path="debug_db",
    settings=Settings(anonymized_telemetry=True)  # optional
)

collection = client.get_or_create_collection(
    name="test_collection",
    embedding_function=None
)

collection.upsert(
    ids=["1"],
    documents=["hello world"],
    embeddings=[[0.1] * 384]
)

print("DONE")