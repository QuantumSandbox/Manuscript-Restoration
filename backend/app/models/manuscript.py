from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class ManuscriptCreate(BaseModel):
    title: str
    collection_source: str = "Unknown"
    script: str = "odia"
    date_period: str = ""
    description: str = ""


class ManuscriptResponse(BaseModel):
    id: int
    title: str
    collection_source: str
    script: str
    date_period: str
    description: str
    original_image_path: str
    enhanced_image_path: str
    status: str
    created_at: datetime
    updated_at: datetime
    suggestion_count: int = 0
    pending_count: int = 0

    class Config:
        from_attributes = True


class SuggestionResponse(BaseModel):
    id: int
    manuscript_id: int
    line_number: int
    character_position: int
    original_char: str
    candidate_text: str
    confidence: float
    source: str
    corpus_reference: str
    image_patch_path: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class EditRequest(BaseModel):
    action: str  # accept, reject, modify
    final_value: str = ""
    reviewer_name: str = "Scholar"
    comment: str = ""


class EditResponse(BaseModel):
    id: int
    suggestion_id: Optional[int]
    manuscript_id: int
    action: str
    previous_value: str
    final_value: str
    reviewer_name: str
    comment: str
    timestamp: datetime

    class Config:
        from_attributes = True


class VersionResponse(BaseModel):
    id: int
    manuscript_id: int
    version_number: int
    transcription_snapshot: str
    image_path: str
    created_by: str
    created_at: datetime

    class Config:
        from_attributes = True


class DashboardStats(BaseModel):
    total_manuscripts: int
    pending_suggestions: int
    accepted_suggestions: int
    rejected_suggestions: int
    recent_activity: List[EditResponse]
    manuscripts_needing_review: List[ManuscriptResponse]
