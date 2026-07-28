from sqlalchemy.orm import Session

from app.models.budget import Budget
from app.schemas.budget import BudgetCreate
from datetime import date

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.budget import Budget
from app.models.expense import Expense
from app.schemas.budget import BudgetCreate


def create_budget(db: Session, budget: BudgetCreate, user_id: int):
    existing_budget = (
        db.query(Budget)
        .filter(
            Budget.user_id == user_id,
            Budget.month == budget.month,
            Budget.year == budget.year,
        )
        .first()
    )

    if existing_budget:
        raise ValueError("Budget already exists for this month.")

    new_budget = Budget(
        amount=budget.amount,
        month=budget.month,
        year=budget.year,
        created_at=__import__("datetime").date.today(),
        user_id=user_id,
    )

    db.add(new_budget)
    db.commit()
    db.refresh(new_budget)

    return new_budget


def get_budgets(db: Session, user_id: int):
    return (
        db.query(Budget)
        .filter(Budget.user_id == user_id)
        .order_by(Budget.year.desc(), Budget.month.desc())
        .all()
    )


def update_budget(db: Session, budget_id: int, amount: float, user_id: int):
    budget = (
        db.query(Budget)
        .filter(
            Budget.id == budget_id,
            Budget.user_id == user_id,
        )
        .first()
    )

    if not budget:
        return None

    budget.amount = amount

    db.commit()
    db.refresh(budget)

    return budget


def delete_budget(db: Session, budget_id: int, user_id: int):
    budget = (
        db.query(Budget)
        .filter(
            Budget.id == budget_id,
            Budget.user_id == user_id,
        )
        .first()
    )

    if not budget:
        return None

    db.delete(budget)
    db.commit()

    return {"message": "Budget deleted successfully"}
def get_budget_overview(db: Session, user_id: int):
    today = date.today()

    budget = (
        db.query(Budget)
        .filter(
            Budget.user_id == user_id,
            Budget.month == today.month,
            Budget.year == today.year,
        )
        .first()
    )

    if not budget:
        return {
            "budget": 0,
            "spent": 0,
            "remaining": 0,
            "utilization": 0,
            "status": "No Budget Set",
        }

    spent = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(
            Expense.user_id == user_id,
            func.extract("month", Expense.expense_date) == today.month,
            func.extract("year", Expense.expense_date) == today.year,
        )
        .scalar()
    )

    spent = float(spent)

    remaining = budget.amount - spent

    utilization = (
        (spent / budget.amount) * 100
        if budget.amount > 0
        else 0
    )

    if spent > budget.amount:
        status = "Exceeded Budget"
    elif utilization >= 90:
        status = "Almost Reached"
    else:
        status = "Within Budget"

    return {
        "budget": budget.amount,
        "spent": spent,
        "remaining": remaining,
        "utilization": round(utilization, 2),
        "status": status,
    }