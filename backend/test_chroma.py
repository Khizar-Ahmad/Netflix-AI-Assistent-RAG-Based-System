# import chromadb

# client = chromadb.PersistentClient(path="test_db")

# collection = client.get_or_create_collection(
#     name="test_collection",
#     embedding_function=None
# )

# collection.upsert(
#     ids=["1"],
#     documents=["hello world"],
#     embeddings=[[0.1] * 384]
# )

# print("DONE")

import chromadb
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")

client = chromadb.PersistentClient(path="chroma_test")

collection = client.get_or_create_collection(name="test_collection",    embedding_function=None
)

text = "hello world"
embedding = model.encode(text).tolist()
print(type(embedding)) 
print(len(embedding)) 

collection.upsert(
    ids=["1"],
    documents=[text],
    embeddings=[embedding]
)

print("DONE SUCCESSFULLY")