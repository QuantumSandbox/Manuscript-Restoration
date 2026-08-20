from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..models.database import get_db, Suggestion, Manuscript
from ..models.manuscript import EditRequest, EditResponse
from ..services.provenance import log_edit

router = APIRouter(prefix="/api/suggestions", tags=["suggestions"])


@router.put("/{suggestion_id}/accept", response_model=EditResponse)
def accept_suggestion(
    suggestion_id: int,
    req: EditRequest,
    db: Session = Depends(get_db),
):
    suggestion = db.query(Suggestion).filter(Suggestion.id == suggestion_id).first()
    if not suggestion:
        raise HTTPException(status_code=404, detail="Suggestion not found")

    suggestion.status = "accepted"

    edit = log_edit(
        db=db,
        manuscript_id=suggestion.manuscript_id,
        action="accept",
        suggestion_id=suggestion_id,
        previous_value=suggestion.original_char,
        final_value=suggestion.candidate_text,
        reviewer_name=req.reviewer_name,
        comment=req.comment,
    )

    db.commit()

    return EditResponse(
        id=edit.id,
        suggestion_id=edit.suggestion_id,
        manuscript_id=edit.manuscript_id,
        action=edit.action,
        previous_value=edit.previous_value,
        final_value=edit.final_value,
        reviewer_name=edit.reviewer_name,
        comment=edit.comment,
        timestamp=edit.timestamp,
    )


@router.put("/{suggestion_id}/reject", response_model=EditResponse)
def reject_suggestion(
    suggestion_id: int,
    req: EditRequest,
    db: Session = Depends(get_db),
):
    suggestion = db.query(Suggestion).filter(Suggestion.id == suggestion_id).first()
    if not suggestion:
        raise HTTPException(status_code=404, detail="Suggestion not found")

    suggestion.status = "rejected"

    edit = log_edit(
        db=db,
        manuscript_id=suggestion.manuscript_id,
        action="reject",
        suggestion_id=suggestion_id,
        previous_value=suggestion.original_char,
        final_value="",
        reviewer_name=req.reviewer_name,
        comment=req.comment,
    )

    db.commit()

    return EditResponse(
        id=edit.id,
        suggestion_id=edit.suggestion_id,
        manuscript_id=edit.manuscript_id,
        action=edit.action,
        previous_value=edit.previous_value,
        final_value=edit.final_value,
        reviewer_name=edit.reviewer_name,
        comment=edit.comment,
        timestamp=edit.timestamp,
    )


@router.put("/{suggestion_id}/edit", response_model=EditResponse)
def edit_suggestion(
    suggestion_id: int,
    req: EditRequest,
    db: Session = Depends(get_db),
):
    suggestion = db.query(Suggestion).filter(Suggestion.id == suggestion_id).first()
    if not suggestion:
        raise HTTPException(status_code=404, detail="Suggestion not found")

    suggestion.status = "modified"
    suggestion.candidate_text = req.final_value

    edit = log_edit(
        db=db,
        manuscript_id=suggestion.manuscript_id,
        action="modify",
        suggestion_id=suggestion_id,
        previous_value=suggestion.original_char,
        final_value=req.final_value,
        reviewer_name=req.reviewer_name,
        comment=req.comment,
    )

    db.commit()

    return EditResponse(
        id=edit.id,
        suggestion_id=edit.suggestion_id,
        manuscript_id=edit.manuscript_id,
        action=edit.action,
        previous_value=edit.previous_value,
        final_value=edit.final_value,
        reviewer_name=edit.reviewer_name,
        comment=edit.comment,
        timestamp=edit.timestamp,
    )


@router.delete("/{suggestion_id}")
def delete_suggestion(suggestion_id: int, db: Session = Depends(get_db)):
    suggestion = db.query(Suggestion).filter(Suggestion.id == suggestion_id).first()
    if not suggestion:
        raise HTTPException(status_code=404, detail="Suggestion not found")

    db.delete(suggestion)
    db.commit()
    return {"message": "Suggestion deleted"}
