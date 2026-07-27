from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.income import (
    IncomeCreate,
    IncomeResponse,
    IncomeUpdate,
)
from app.services.income_service import (
    create_income,
    delete_income,
    get_all_income,
    get_income_by_id,
    update_income,
)

router = APIRouter(
    prefix="/income",
    tags=["Income"],
)


@router.post("/", response_model=IncomeResponse)
def add_income(
    income: IncomeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_income(
        db=db,
        income=income,
        user_id=current_user.id,
    )


@router.get("/", response_model=List[IncomeResponse])
def read_all_income(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_all_income(
        db=db,
        user_id=current_user.id,
    )


@router.get("/{income_id}", response_model=IncomeResponse)
def read_income(
    income_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_income_by_id(
        db=db,
        income_id=income_id,
        user_id=current_user.id,
    )


@router.put("/{income_id}", response_model=IncomeResponse)
def edit_income(
    income_id: int,
    income: IncomeUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return update_income(
        db=db,
        income_id=income_id,
        income_data=income,
        user_id=current_user.id,
    )


@router.delete("/{income_id}")
def remove_income(
    income_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return delete_income(
        db=db,
        income_id=income_id,
        user_id=current_user.id,
    )