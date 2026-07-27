from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.budget import (
    BudgetCreate,
    BudgetUpdate,
    BudgetResponse,
    BudgetOverview,
)
from app.services.budget_service import (
    create_budget,
    get_budgets,
    update_budget,
    delete_budget,
    get_budget_overview,
)

router = APIRouter(
    prefix="/budgets",
    tags=["Budgets"],
)


@router.post("/", response_model=BudgetResponse)
def create(
    budget: BudgetCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        return create_budget(
            db=db,
            budget=budget,
            user_id=current_user.id,
        )
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )


@router.get("/", response_model=List[BudgetResponse])
def get_all(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_budgets(
        db=db,
        user_id=current_user.id,
    )


@router.put("/{budget_id}", response_model=BudgetResponse)
def update(
    budget_id: int,
    budget: BudgetUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    updated = update_budget(
        db=db,
        budget_id=budget_id,
        amount=budget.amount,
        user_id=current_user.id,
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Budget not found",
        )

    return updated


@router.delete("/{budget_id}")
def delete(
    budget_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    deleted = delete_budget(
        db=db,
        budget_id=budget_id,
        user_id=current_user.id,
    )

    if deleted is None:
        raise HTTPException(
            status_code=404,
            detail="Budget not found",
        )

    return deleted
@router.get(
    "/overview",
    response_model=BudgetOverview,
)
def budget_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_budget_overview(
        db=db,
        user_id=current_user.id,
    )