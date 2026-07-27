from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.services.ai_service import generate_ai_insights

router = APIRouter(
    prefix="/ai",
    tags=["AI Insights"],
)


# ------------------------------------
# AI Spending Insights
# ------------------------------------
@router.get("/insights")
def get_ai_insights(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return generate_ai_insights(
        db=db,
        user_id=current_user.id,
    )