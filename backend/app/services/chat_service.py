from sqlalchemy.orm import joinedload,Session
from app.models import Chat,Message
from sqlalchemy import func
def get_user_chats_with_messages(db: Session, user_id: int):
    # return (
    #     db.query(Chat)
    #     .options(joinedload(Chat.messages))  # eager load messages
    #     .filter(Chat.user_id == user_id)
    #     .all()
    # )
    return (
    db.query(Chat)
    .join(Chat.messages)
    .options(joinedload(Chat.messages))
    .filter(Chat.user_id == user_id)
    .group_by(Chat.id)
    .order_by(func.max(Message.created_at).desc())
    .all()
)
