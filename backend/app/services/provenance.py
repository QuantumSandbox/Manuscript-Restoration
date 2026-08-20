"""
Provenance service — append-only audit trail for all edits.
"""
from datetime import datetime
from sqlalchemy.orm import Session
from ..models.database import Edit, Version, Manuscript, Suggestion


def log_edit(
    db: Session,
    manuscript_id: int,
    action: str,
    suggestion_id: int = None,
    previous_value: str = "",
    final_value: str = "",
    reviewer_name: str = "Scholar",
    comment: str = "",
) -> Edit:
    """Append an edit record to the provenance log."""
    edit = Edit(
        suggestion_id=suggestion_id,
        manuscript_id=manuscript_id,
        action=action,
        previous_value=previous_value,
        final_value=final_value,
        reviewer_name=reviewer_name,
        comment=comment,
        timestamp=datetime.utcnow(),
    )
    db.add(edit)
    db.commit()
    db.refresh(edit)
    return edit


def create_version_snapshot(
    db: Session,
    manuscript_id: int,
    transcription: str,
    image_path: str = "",
    created_by: str = "system",
) -> Version:
    """Create a version snapshot of the current transcription state."""
    last_version = (
        db.query(Version)
        .filter(Version.manuscript_id == manuscript_id)
        .order_by(Version.version_number.desc())
        .first()
    )
    next_version = (last_version.version_number + 1) if last_version else 1

    version = Version(
        manuscript_id=manuscript_id,
        version_number=next_version,
        transcription_snapshot=transcription,
        image_path=image_path,
        created_by=created_by,
        created_at=datetime.utcnow(),
    )
    db.add(version)
    db.commit()
    db.refresh(version)
    return version


def get_provenance_timeline(db: Session, manuscript_id: int) -> list:
    """Get the full provenance timeline for a manuscript."""
    edits = (
        db.query(Edit)
        .filter(Edit.manuscript_id == manuscript_id)
        .order_by(Edit.timestamp.asc())
        .all()
    )

    versions = (
        db.query(Version)
        .filter(Version.manuscript_id == manuscript_id)
        .order_by(Version.version_number.asc())
        .all()
    )

    timeline = []

    manuscript = db.query(Manuscript).filter(Manuscript.id == manuscript_id).first()
    if manuscript:
        timeline.append({
            "type": "upload",
            "title": "Original Upload",
            "description": f"Manuscript '{manuscript.title}' uploaded",
            "timestamp": manuscript.created_at.isoformat(),
            "actor": manuscript.collection_source or "Unknown",
            "details": f"File: {manuscript.original_image_path}",
        })

    for v in versions:
        timeline.append({
            "type": "version",
            "title": f"Version {v.version_number}",
            "description": f"Transcription snapshot created",
            "timestamp": v.created_at.isoformat(),
            "actor": v.created_by,
            "details": f"Transcription length: {len(v.transcription_snapshot)} chars",
        })

    for e in edits:
        action_labels = {
            "accept": "Suggestion Accepted",
            "reject": "Suggestion Rejected",
            "modify": "Character Modified",
            "manual_edit": "Manual Edit",
        }
        timeline.append({
            "type": "edit",
            "title": action_labels.get(e.action, e.action.title()),
            "description": f"'{e.previous_value}' → '{e.final_value}'" if e.final_value else e.action,
            "timestamp": e.timestamp.isoformat(),
            "actor": e.reviewer_name,
            "details": e.comment or "",
            "action": e.action,
        })

    timeline.sort(key=lambda x: x["timestamp"])
    return timeline
