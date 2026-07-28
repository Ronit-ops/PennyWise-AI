from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.ai import AIInsightResponse
from app.services.ai_service import generate_ai_insights

router = APIRouter(
    prefix="/ai",
    tags=["AI Insights"],
)


# =====================================================
# AI Financial Insights
# =====================================================
@router.get(
    "/insights",
    response_model=AIInsightResponse,
)
def get_ai_insights(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Returns AI-powered financial insights for the logged-in user.

    Includes:
    - Monthly Income
    - Monthly Expense
    - Monthly Budget
    - Savings
    - Expense Ratio
    - Savings Ratio
    - Budget Usage
    - Financial Health Score
    - Financial Status
    - Highest Spending Category
    - Highest Spending Amount
    - AI Summary
    - Personalized Financial Tips
    """

    return generate_ai_insights(
        db=db,
        user_id=current_user.id,
    )