import os
import shutil
from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional

from ..models.database import get_db, Manuscript, Suggestion
from ..models.manuscript import ManuscriptResponse, SuggestionResponse
from ..config import UPLOADS_DIR, ENHANCED_DIR, PATCHES_DIR
from ..services.enhancement import enhance_manuscript, detect_text_regions, segment_characters_in_line
from ..services.ocr_engine import recognize_characters, generate_transcription, get_suggestions_for_uncertain
from ..services.reconstruction import reconstruct_manuscript
from ..services.provenance import log_edit, create_version_snapshot

router = APIRouter(prefix="/api/manuscripts", tags=["manuscripts"])


@router.post("", response_model=ManuscriptResponse)
async def upload_manuscript(
    title: str = Form(...),
    collection_source: str = Form("Unknown"),
    script: str = Form("odia"),
    date_period: str = Form(""),
    description: str = Form(""),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    ext = os.path.splitext(file.filename)[1]
    temp_path = UPLOADS_DIR / f"temp_{file.filename}"
    with open(temp_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    manuscript = Manuscript(
        title=title,
        collection_source=collection_source,
        script=script,
        date_period=date_period,
        description=description,
        original_image_path="",
        status="uploaded",
    )
    db.add(manuscript)
    db.commit()
    db.refresh(manuscript)

    final_filename = f"manuscript_{manuscript.id}{ext}"
    final_path = UPLOADS_DIR / final_filename
    os.rename(str(temp_path), str(final_path))
    manuscript.original_image_path = str(final_path)
    db.commit()
    db.refresh(manuscript)

    return ManuscriptResponse(
        id=manuscript.id,
        title=manuscript.title,
        collection_source=manuscript.collection_source,
        script=manuscript.script,
        date_period=manuscript.date_period,
        description=manuscript.description,
        original_image_path=manuscript.original_image_path,
        enhanced_image_path=manuscript.enhanced_image_path,
        status=manuscript.status,
        created_at=manuscript.created_at,
        updated_at=manuscript.updated_at,
        suggestion_count=0,
        pending_count=0,
    )


@router.get("", response_model=list[ManuscriptResponse])
def list_manuscripts(
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
):
    manuscripts = db.query(Manuscript).offset(skip).limit(limit).all()
    results = []
    for m in manuscripts:
        total = db.query(Suggestion).filter(Suggestion.manuscript_id == m.id).count()
        pending = db.query(Suggestion).filter(
            Suggestion.manuscript_id == m.id, Suggestion.status == "pending"
        ).count()
        results.append(ManuscriptResponse(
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
            suggestion_count=total,
            pending_count=pending,
        ))
    return results


@router.get("/{manuscript_id}", response_model=ManuscriptResponse)
def get_manuscript(manuscript_id: int, db: Session = Depends(get_db)):
    m = db.query(Manuscript).filter(Manuscript.id == manuscript_id).first()
    if not m:
        raise HTTPException(status_code=404, detail="Manuscript not found")
    total = db.query(Suggestion).filter(Suggestion.manuscript_id == m.id).count()
    pending = db.query(Suggestion).filter(
        Suggestion.manuscript_id == m.id, Suggestion.status == "pending"
    ).count()
    return ManuscriptResponse(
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
        suggestion_count=total,
        pending_count=pending,
    )


@router.post("/{manuscript_id}/process")
def process_manuscript(manuscript_id: int, db: Session = Depends(get_db)):
    m = db.query(Manuscript).filter(Manuscript.id == manuscript_id).first()
    if not m:
        raise HTTPException(status_code=404, detail="Manuscript not found")

    m.status = "processing"
    db.commit()

    try:
        enhanced_path = enhance_manuscript(m.original_image_path, m.id)
        m.enhanced_image_path = enhanced_path

        regions = detect_text_regions(m.original_image_path)

        if not regions:
            h, w = 800, 600
            regions = [(50, 50, w - 100, 40), (50, 110, w - 100, 40), (50, 170, w - 100, 40)]

        all_recognitions = []
        all_suggestions = []
        patches = []

        for line_idx, region in enumerate(regions):
            char_regions = segment_characters_in_line(m.original_image_path, region)
            if not char_regions:
                char_regions = [(region[0] + i * 25, region[1], 20, region[3]) for i in range(5)]

            line_recognitions = recognize_characters(m.original_image_path, char_regions)
            for r in line_recognitions:
                r["line"] = line_idx
            all_recognitions.extend(line_recognitions)

            line_suggestions = get_suggestions_for_uncertain(line_recognitions)
            all_suggestions.extend(line_suggestions)

        for sug in all_suggestions:
            candidates = sug["candidates"]
            for cand in candidates:
                suggestion = Suggestion(
                    manuscript_id=m.id,
                    line_number=sug["line"],
                    character_position=sug["position"],
                    original_char=sug["original_char"],
                    candidate_text=cand["text"],
                    confidence=cand["confidence"],
                    source=cand["source"],
                    corpus_reference=cand.get("corpus_reference", ""),
                    image_patch_path="",
                    status="pending",
                )
                db.add(suggestion)

        db.commit()

        transcription = generate_transcription(regions)
        create_version_snapshot(db, m.id, transcription, enhanced_path, "AI Pipeline v1.0")

        m.status = "ready"
        db.commit()

        return {
            "message": "Processing complete",
            "manuscript_id": m.id,
            "enhanced_image": enhanced_path,
            "regions_detected": len(regions),
            "suggestions_generated": len(all_suggestions),
        }

    except Exception as e:
        m.status = "uploaded"
        db.commit()
        raise HTTPException(status_code=500, detail=f"Processing failed: {str(e)}")


@router.get("/{manuscript_id}/suggestions", response_model=list[SuggestionResponse])
def get_suggestions(
    manuscript_id: int,
    status: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Suggestion).filter(Suggestion.manuscript_id == manuscript_id)
    if status:
        query = query.filter(Suggestion.status == status)
    return query.order_by(Suggestion.line_number, Suggestion.character_position).all()


@router.get("/{manuscript_id}/transcription")
def get_transcription(manuscript_id: int, db: Session = Depends(get_db)):
    m = db.query(Manuscript).filter(Manuscript.id == manuscript_id).first()
    if not m:
        raise HTTPException(status_code=404, detail="Manuscript not found")

    suggestions = db.query(Suggestion).filter(
        Suggestion.manuscript_id == manuscript_id
    ).order_by(Suggestion.line_number, Suggestion.character_position).all()

    lines = {}
    for s in suggestions:
        line = s.line_number
        if line not in lines:
            lines[line] = []
        if s.status == "accepted":
            lines[line].append((s.character_position, s.candidate_text))
        elif s.status != "rejected":
            lines[line].append((s.character_position, s.original_char))

    transcription_lines = []
    for line_num in sorted(lines.keys()):
        chars = sorted(lines[line_num], key=lambda x: x[0])
        transcription_lines.append("".join(c[1] for c in chars))

    return {"transcription": "\n".join(transcription_lines), "line_count": len(lines)}
