from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.expense import Expense
from app.models.income import Income
from sqlalchemy import extract
import calendar

def get_dashboard_summary(db: Session, user_id: int):
    total_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(Income.user_id == user_id)
        .scalar()
    )

    total_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(Expense.user_id == user_id)
        .scalar()
    )

    income_count = (
        db.query(Income)
        .filter(Income.user_id == user_id)
        .count()
    )

    expense_count = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .count()
    )

    return {
        "total_income": float(total_income),
        "total_expense": float(total_expense),
        "current_balance": float(total_income - total_expense),
        "income_count": income_count,
        "expense_count": expense_count,
    }
from sqlalchemy import extract


def get_category_breakdown(db: Session, user_id: int):
    result = (
        db.query(
            Expense.category,
            func.sum(Expense.amount)
        )
        .filter(Expense.user_id == user_id)
        .group_by(Expense.category)
        .all()
    )

    return [
        {
            "category": category,
            "amount": float(amount)
        }
        for category, amount in result
    ]
def get_monthly_income_expense(db: Session, user_id: int):
    monthly_data = []

    for month in range(1, 13):

        income = (
            db.query(func.coalesce(func.sum(Income.amount), 0))
            .filter(
                Income.user_id == user_id,
                extract("month", Income.income_date) == month,
            )
            .scalar()
        )

        expense = (
            db.query(func.coalesce(func.sum(Expense.amount), 0))
            .filter(
                Expense.user_id == user_id,
                extract("month", Expense.expense_date) == month,
            )
            .scalar()
        )

        monthly_data.append(
            {
                "month": calendar.month_abbr[month],
                "income": float(income),
                "expense": float(expense),
            }
        )

    return monthly_data
from datetime import datetime


def get_recent_transactions(db: Session, user_id: int, limit: int = 10):
    transactions = []

    # Expenses
    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .all()
    )

    for expense in expenses:
        transactions.append(
            {
                "id": expense.id,
                "title": expense.title,
                "amount": float(expense.amount),
                "transaction_type": "Expense",
                "category_or_source": expense.category,
                "date": expense.expense_date.isoformat(),
            }
        )

    # Income
    incomes = (
        db.query(Income)
        .filter(Income.user_id == user_id)
        .all()
    )

    for income in incomes:
        transactions.append(
            {
                "id": income.id,
                "title": income.title,
                "amount": float(income.amount),
                "transaction_type": "Income",
                "category_or_source": income.source,
                "date": income.income_date.isoformat(),
            }
        )

    # Sort newest first
    transactions.sort(
        key=lambda x: datetime.fromisoformat(x["date"]),
        reverse=True,
    )

    return transactions[:limit]
def get_savings_rate(db: Session, user_id: int):
    total_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(Income.user_id == user_id)
        .scalar()
    )

    total_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(Expense.user_id == user_id)
        .scalar()
    )

    total_income = float(total_income)
    total_expense = float(total_expense)

    current_balance = total_income - total_expense

    if total_income > 0:
        savings_rate = (current_balance / total_income) * 100
    else:
        savings_rate = 0

    return {
        "savings_rate": round(savings_rate, 2),
        "total_income": total_income,
        "total_expense": total_expense,
        "current_balance": current_balance,
    }