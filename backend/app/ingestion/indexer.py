from app.ingestion.chunker import chunk_text

def index_documents(documents, embedder, collection):

    for doc in documents:
        chunks = chunk_text(doc["text"])
        print('---------New docs-------')
        for idx, chunk in enumerate(chunks):
            chunk_id = f"{doc['id']}_chunk_{idx}"
            print(f"Inserting chunk: {chunk_id}")
            
            # Get embedding for this single chunk
            embedding = embedder.embed([chunk])[0]
            print(len(embedding))
            print(type(embedding))
            # Insert into Chroma one by one
            collection.upsert(
                ids=[chunk_id],
                documents=[chunk],
                # embeddings=[embedding],
                embeddings=[embedding]
                # metadatas=[doc["metadata"]]
            )

            # Persist to disk after each chunk (optional but ensures DB appears)
            # collection.persist()

            print(f"Inserted chunk {chunk_id}")

    # texts = []
    # metadatas = []
    # ids = []

    # for doc in documents:
    #     chunks = chunk_text(doc["text"])

    #     for idx, chunk in enumerate(chunks):
    #         print(idx)
    #         ids.append(f"{doc['id']}_chunk_{idx}")
    #         texts.append(chunk)
    #         metadatas.append(doc["metadata"])

    # embeddings = embedder.embed(texts)

    # print('embeddings ready',embeddings[0])
    # # collection.add(
    # #     documents=texts,
    # #     metadatas=metadatas,
    # #     embeddings=embeddings,
    # #     ids=ids
    # # )
    # # print('After db insertion')
    # BATCH_SIZE = 50  # adjust based on RAM

    # for i in range(0, len(texts), BATCH_SIZE):
    #     batch_texts = texts[i:i+BATCH_SIZE]
    #     batch_embeddings = embeddings[i:i+BATCH_SIZE]
    #     batch_metadatas = metadatas[i:i+BATCH_SIZE]
    #     batch_ids = ids[i:i+BATCH_SIZE]

    #     collection.add(
    #         documents=batch_texts,
    #         embeddings=batch_embeddings,
    #         metadatas=batch_metadatas,
    #         ids=batch_ids
    #     )
        
    #     print(f"Inserted batch {i // BATCH_SIZE + 1}")