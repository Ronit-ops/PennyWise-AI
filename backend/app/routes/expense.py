from datetime import date
from typing import List

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.expense import (
    ExpenseCreate,
    ExpenseResponse,
    ExpenseUpdate,
)
from app.services.expense_service import (
    create_expense,
    delete_expense,
    get_all_expenses,
    get_expense_by_id,
    update_expense,
    search_expenses,
    monthly_expense_report,
    category_expense_report,
)

router = APIRouter(
    prefix="/expenses",
    tags=["Expenses"],
)


# ------------------------------------
# Create Expense
# ------------------------------------
@router.post("/", response_model=ExpenseResponse)
def add_expense(
    expense: ExpenseCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_expense(
        db=db,
        expense=expense,
        user_id=current_user.id,
    )


# ------------------------------------
# Get All Expenses
# ------------------------------------
@router.get("/", response_model=List[ExpenseResponse])
def read_all_expenses(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_all_expenses(
        db=db,
        user_id=current_user.id,
    )


# ------------------------------------
# Search + Filter + Sort + Pagination
# ------------------------------------
@router.get("/search")
def search_all_expenses(
    search: str | None = Query(default=None),
    category: str | None = Query(default=None),
    start_date: date | None = Query(default=None),
    end_date: date | None = Query(default=None),
    sort: str = Query(
        default="latest",
        description="latest | oldest | amount_asc | amount_desc",
    ),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=10, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return search_expenses(
        db=db,
        user_id=current_user.id,
        search=search,
        category=category,
        start_date=start_date,
        end_date=end_date,
        sort=sort,
        page=page,
        limit=limit,
    )


# ------------------------------------
# Monthly Expense Report
# ------------------------------------
@router.get("/report/monthly")
def get_monthly_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return monthly_expense_report(
        db=db,
        user_id=current_user.id,
    )


# ------------------------------------
# Category-wise Expense Report
# ------------------------------------
@router.get("/report/category")
def get_category_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return category_expense_report(
        db=db,
        user_id=current_user.id,
    )


# ------------------------------------
# Get Expense By ID
# ------------------------------------
@router.get("/{expense_id}", response_model=ExpenseResponse)
def read_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_expense_by_id(
        db=db,
        expense_id=expense_id,
        user_id=current_user.id,
    )


# ------------------------------------
# Update Expense
# ------------------------------------
@router.put("/{expense_id}", response_model=ExpenseResponse)
def edit_expense(
    expense_id: int,
    expense: ExpenseUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return update_expense(
        db=db,
        expense_id=expense_id,
        expense_data=expense,
        user_id=current_user.id,
    )


# ------------------------------------
# Delete Expense
# ------------------------------------
@router.delete("/{expense_id}")
def remove_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return delete_expense(
        db=db,
        expense_id=expense_id,
        user_id=current_user.id,
    )