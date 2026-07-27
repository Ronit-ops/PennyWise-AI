from datetime import date
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.expense import Expense
from app.models.income import Income


def generate_ai_insights(
    db: Session,
    user_id: int,
):
    today = date.today()

    # -----------------------------
    # Monthly Expense
    # -----------------------------
    monthly_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(
            Expense.user_id == user_id,
            func.extract("month", Expense.expense_date) == today.month,
            func.extract("year", Expense.expense_date) == today.year,
        )
        .scalar()
    )

    # -----------------------------
    # Monthly Income
    # -----------------------------
    monthly_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(
            Income.user_id == user_id,
            func.extract("month", Income.income_date) == today.month,
            func.extract("year", Income.income_date) == today.year,
        )
        .scalar()
    )

    # -----------------------------
    # Highest Spending Category
    # -----------------------------
    highest_category = (
        db.query(
            Expense.category,
            func.sum(Expense.amount).label("total"),
        )
        .filter(
            Expense.user_id == user_id,
            func.extract("month", Expense.expense_date) == today.month,
            func.extract("year", Expense.expense_date) == today.year,
        )
        .group_by(Expense.category)
        .order_by(func.sum(Expense.amount).desc())
        .first()
    )

    category = "N/A"
    highest_amount = 0

    if highest_category:
        category = highest_category.category
        highest_amount = float(highest_category.total)

    savings = float(monthly_income) - float(monthly_expense)

    tips = []

    if monthly_income == 0:
        tips.append(
            "No income has been recorded this month."
        )

    if monthly_expense > monthly_income:
        tips.append(
            "Warning: Your expenses are higher than your income."
        )

    if highest_amount > 0:
        tips.append(
            f"Your highest spending category is '{category}'."
        )

    if savings > 0:
        tips.append(
            f"You saved ₹{round(savings,2)} this month."
        )

    if savings < 0:
        tips.append(
            "Your budget is running negative."
        )

    if monthly_expense == 0:
        tips.append(
            "Great! No expenses have been recorded this month."
        )

    return {
        "monthly_income": float(monthly_income),
        "monthly_expense": float(monthly_expense),
        "highest_category": category,
        "highest_spending": highest_amount,
        "savings": savings,
        "tips": tips,
    }