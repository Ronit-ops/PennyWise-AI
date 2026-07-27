from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.dashboard import DashboardSummary
from app.services.dashboard_service import get_dashboard_summary
from typing import List
from app.schemas.dashboard import CategoryData
from app.services.dashboard_service import get_category_breakdown
from typing import List

from app.schemas.dashboard import MonthlyData
from app.services.dashboard_service import get_monthly_income_expense
from app.schemas.dashboard import RecentTransaction
from app.services.dashboard_service import get_recent_transactions
from app.schemas.dashboard import SavingsRate
from app.services.dashboard_service import get_savings_rate

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)


@router.get(
    "/summary",
    response_model=DashboardSummary,
)
def dashboard_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_dashboard_summary(
        db=db,
        user_id=current_user.id,
    )
@router.get(
    "/categories",
    response_model=List[CategoryData]
)
def category_breakdown(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_category_breakdown(
        db=db,
        user_id=current_user.id
    )
@router.get(
    "/monthly",
    response_model=List[MonthlyData]
)
def monthly_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_monthly_income_expense(
        db=db,
        user_id=current_user.id,
    )
@router.get(
    "/recent-transactions",
    response_model=list[RecentTransaction],
)
def recent_transactions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_recent_transactions(
        db=db,
        user_id=current_user.id,
    )
@router.get(
    "/savings-rate",
    response_model=SavingsRate,
)
def savings_rate(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_savings_rate(
        db=db,
        user_id=current_user.id,
    )