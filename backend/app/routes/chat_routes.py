from fastapi import APIRouter,Request,Depends
from app.config import DATA_DIR, CHROMA_DIR, EMBEDDING_MODEL
from app.ingestion.loader import load_documents
from app.ingestion.embedder import Embedder
from app.ingestion.indexer import index_documents
from app.vectorstore.chroma import get_chroma_collection
from app.services.retriever import retrieveEmbeddings
from app.services.prompt_builder import build_prompt,build_topic_prompt
from app.services.generator import generate_answer,generate_topic
from app.utils.validators import validate_and_clean_query
from app.schemas.chat_schemas import AskSchema,ChatOut,MessageOut
from app.models import Chat
from app.db.db import SessionLocal
from sqlalchemy.orm import Session
from app.services.chat_service import get_user_chats_with_messages

router = APIRouter()
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
@router.post("/ingest")
def ingest_data():
    documents = load_documents(DATA_DIR)

    embedder = Embedder(EMBEDDING_MODEL)
    collection = get_chroma_collection(str(CHROMA_DIR))

    index_documents(documents, embedder, collection)

    return {
        "status": "success",
        "documents_ingested": len(documents)
    }

@router.post("/api/users/ask/{user_id}",response_model=ChatOut)
async def ask_question(user_id:int,payload:AskSchema, request: Request,db: Session = Depends(get_db)):
    query=payload.query
    topic_id=payload.topic_id
    cleaned_query = validate_and_clean_query(query)
    print(payload)
    # topic_id=1
    if topic_id is None:
        topicPrompt= build_topic_prompt(cleaned_query)
        topic_title = generate_topic(topicPrompt)  # function to call LLM
        new_chat = Chat(user_id=user_id, topic=topic_title)
        db.add(new_chat)
        db.commit()
        db.refresh(new_chat)
        topic_id = new_chat
    embedder = request.app.state.embedder
    embeddings= retrieveEmbeddings(embedder,cleaned_query)
    # if not embeddings:
    #     return "No relevant information found."
    # print(embeddings)
    THRESHOLD = 0.8  
    docs = embeddings["documents"][0]
    distances = embeddings["distances"][0]
    filtered_docs = [
        doc for doc, score in zip(docs, distances)
        if score < THRESHOLD
    ]
    embeddings=filtered_docs
    flag=False
    if embeddings:
        flag=True
    prompt = build_prompt(cleaned_query, embeddings)
    answer = generate_answer(prompt,cleaned_query,db,topic_id,flag)

    return answer

@router.get("/api/users/{user_id}/chats",response_model=list[ChatOut])
def get_user_chats(user_id: int, db: Session = Depends(get_db)):
    print(user_id)
    return get_user_chats_with_messages(db, user_id)