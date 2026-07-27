from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.income import Income
from app.schemas.income import IncomeCreate, IncomeUpdate


def create_income(
    db: Session,
    income: IncomeCreate,
    user_id: int
):
    new_income = Income(
        title=income.title,
        amount=income.amount,
        source=income.source,
        description=income.description,
        income_date=income.income_date,
        user_id=user_id
    )

    db.add(new_income)
    db.commit()
    db.refresh(new_income)

    return new_income


def get_all_income(
    db: Session,
    user_id: int
):
    return (
        db.query(Income)
        .filter(Income.user_id == user_id)
        .order_by(Income.income_date.desc())
        .all()
    )


def get_income_by_id(
    db: Session,
    income_id: int,
    user_id: int
):
    income = (
        db.query(Income)
        .filter(
            Income.id == income_id,
            Income.user_id == user_id
        )
        .first()
    )

    if not income:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Income not found"
        )

    return income


def update_income(
    db: Session,
    income_id: int,
    income_data: IncomeUpdate,
    user_id: int
):
    income = (
        db.query(Income)
        .filter(
            Income.id == income_id,
            Income.user_id == user_id
        )
        .first()
    )

    if not income:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Income not found"
        )

    update_data = income_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(income, key, value)

    db.commit()
    db.refresh(income)

    return income


def delete_income(
    db: Session,
    income_id: int,
    user_id: int
):
    income = (
        db.query(Income)
        .filter(
            Income.id == income_id,
            Income.user_id == user_id
        )
        .first()
    )

    if not income:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Income not found"
        )

    db.delete(income)
    db.commit()

    return {
        "message": "Income deleted successfully"
    }