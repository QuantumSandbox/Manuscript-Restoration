from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..models.database import get_db, Manuscript, Suggestion, Edit, Version
from ..models.manuscript import VersionResponse, EditResponse, DashboardStats, ManuscriptResponse
from ..services.provenance import get_provenance_timeline

router = APIRouter(prefix="/api", tags=["provenance", "dashboard"])


@router.get("/manuscripts/{manuscript_id}/provenance")
def get_manuscript_provenance(manuscript_id: int, db: Session = Depends(get_db)):
    m = db.query(Manuscript).filter(Manuscript.id == manuscript_id).first()
    if not m:
        raise HTTPException(status_code=404, detail="Manuscript not found")

    timeline = get_provenance_timeline(db, manuscript_id)
    return {"timeline": timeline, "total_events": len(timeline)}


@router.get("/manuscripts/{manuscript_id}/versions", response_model=list[VersionResponse])
def get_manuscript_versions(manuscript_id: int, db: Session = Depends(get_db)):
    versions = (
        db.query(Version)
        .filter(Version.manuscript_id == manuscript_id)
        .order_by(Version.version_number.desc())
        .all()
    )
    return versions


@router.get("/dashboard", response_model=DashboardStats)
def get_dashboard(db: Session = Depends(get_db)):
    total_manuscripts = db.query(Manuscript).count()

    pending = db.query(Suggestion).filter(Suggestion.status == "pending").count()
    accepted = db.query(Suggestion).filter(Suggestion.status == "accepted").count()
    rejected = db.query(Suggestion).filter(Suggestion.status == "rejected").count()

    recent_edits = (
        db.query(Edit)
        .order_by(Edit.timestamp.desc())
        .limit(10)
        .all()
    )
    recent_activity = [
        EditResponse(
            id=e.id,
            suggestion_id=e.suggestion_id,
            manuscript_id=e.manuscript_id,
            action=e.action,
            previous_value=e.previous_value,
            final_value=e.final_value,
            reviewer_name=e.reviewer_name,
            comment=e.comment,
            timestamp=e.timestamp,
        )
        for e in recent_edits
    ]

    manuscripts_needing = (
        db.query(Manuscript)
        .filter(Manuscript.status.in_(["uploaded", "ready"]))
        .all()
    )
    review_list = []
    for m in manuscripts_needing:
        pending_count = db.query(Suggestion).filter(
            Suggestion.manuscript_id == m.id, Suggestion.status == "pending"
        ).count()
        if pending_count > 0:
            review_list.append(ManuscriptResponse(
                id=m.id,
                title=m.title,
                collection_source=m.collection_source,
                script=m.script,
                date_period=m.date_period,
                description=m.description,
                original_image_path=m.original_image_path,
                enhanced_image_path=m.enhanced_image_path,
                status=m.status,
                created_at=m.created_at,
                updated_at=m.updated_at,
                suggestion_count=db.query(Suggestion).filter(Suggestion.manuscript_id == m.id).count(),
                pending_count=pending_count,
            ))

    return DashboardStats(
        total_manuscripts=total_manuscripts,
        pending_suggestions=pending,
        accepted_suggestions=accepted,
        rejected_suggestions=rejected,
        recent_activity=recent_activity,
        manuscripts_needing_review=review_list[:5],
    )
