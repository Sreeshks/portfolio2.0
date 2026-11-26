from __future__ import annotations

from typing import List

from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.auth import get_current_admin
from app.database import get_db
from app.models import AdminUser, Message
from app.schemas import MessageCreate, MessageOut

router = APIRouter(prefix="/api/messages", tags=["Messages"])


@router.post("", response_model=MessageOut, status_code=status.HTTP_201_CREATED)
def create_message(payload: MessageCreate, db: Session = Depends(get_db)) -> Message:
    msg = Message(**payload.model_dump())
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg


@router.get("", response_model=List[MessageOut])
def list_messages(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
) -> List[Message]:
    stmt = select(Message).order_by(Message.created_at.desc(), Message.id.desc())
    return list(db.scalars(stmt).all())


@router.patch("/{message_id}/read", response_model=MessageOut)
def mark_message_read(
    message_id: int,
    is_read: bool = True,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
) -> Message:
    msg = db.get(Message, message_id)
    if msg is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    msg.is_read = is_read
    db.commit()
    db.refresh(msg)
    return msg


@router.delete("/{message_id}", status_code=status.HTTP_204_NO_CONTENT, response_class=Response)
def delete_message(
    message_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
) -> Response:
    msg = db.get(Message, message_id)
    if msg is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    db.delete(msg)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
