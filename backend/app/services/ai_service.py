from datetime import date
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.expense import Expense
from app.models.income import Income
from app.models.budget import Budget


def generate_ai_insights(
    db: Session,
    user_id: int,
):
    today = date.today()

    # ==================================================
    # Monthly Income
    # ==================================================
    monthly_income = (
        db.query(func.coalesce(func.sum(Income.amount), 0))
        .filter(
            Income.user_id == user_id,
            func.extract("month", Income.income_date) == today.month,
            func.extract("year", Income.income_date) == today.year,
        )
        .scalar()
    )

    # ==================================================
    # Monthly Expense
    # ==================================================
    monthly_expense = (
        db.query(func.coalesce(func.sum(Expense.amount), 0))
        .filter(
            Expense.user_id == user_id,
            func.extract("month", Expense.expense_date) == today.month,
            func.extract("year", Expense.expense_date) == today.year,
        )
        .scalar()
    )

    # ==================================================
    # Monthly Budget
    # ==================================================
    monthly_budget = (
        db.query(func.coalesce(func.sum(Budget.amount), 0))
        .filter(Budget.user_id == user_id)
        .scalar()
    )

    # ==================================================
    # Highest Spending Category
    # ==================================================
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
    highest_spending = 0

    if highest_category:
        category = highest_category.category
        highest_spending = float(highest_category.total)

    monthly_income = float(monthly_income)
    monthly_expense = float(monthly_expense)
    monthly_budget = float(monthly_budget)

    savings = monthly_income - monthly_expense

    expense_ratio = 0
    savings_ratio = 0
    budget_usage = 0

    if monthly_income > 0:
        expense_ratio = round(
            (monthly_expense / monthly_income) * 100,
            2,
        )

        savings_ratio = round(
            (savings / monthly_income) * 100,
            2,
        )

    if monthly_budget > 0:
        budget_usage = round(
            (monthly_expense / monthly_budget) * 100,
            2,
        )

    # ==================================================
    # Financial Health Score
    # ==================================================
    health_score = 100

    if expense_ratio > 80:
        health_score -= 30
    elif expense_ratio > 60:
        health_score -= 15

    if budget_usage > 100:
        health_score -= 20
    elif budget_usage > 80:
        health_score -= 10

    if savings < 0:
        health_score -= 30

    health_score = max(0, min(100, health_score))

    if health_score >= 80:
        financial_status = "Excellent"
    elif health_score >= 60:
        financial_status = "Good"
    elif health_score >= 40:
        financial_status = "Average"
    else:
        financial_status = "Needs Improvement"

    # ==================================================
    # Smart AI Tips
    # ==================================================
    tips = []

    if monthly_income == 0:
        tips.append("No income has been recorded this month.")

    if monthly_expense == 0:
        tips.append("Great! No expenses have been recorded this month.")

    if expense_ratio > 80:
        tips.append(
            "You are spending more than 80% of your income. Try reducing unnecessary expenses."
        )

    if budget_usage > 100:
        tips.append(
            "You have exceeded your budget this month."
        )

    if savings > 0:
        tips.append(
            f"Great job! You saved ₹{round(savings,2)} this month."
        )

    if savings < 0:
        tips.append(
            "Your expenses are higher than your income."
        )

    if highest_spending > 0:
        tips.append(
            f"Your highest spending category is '{category}'."
        )

    if savings_ratio >= 20:
        tips.append(
            "Excellent saving habit! Keep investing consistently."
        )

    if savings_ratio < 10 and monthly_income > 0:
        tips.append(
            "Try saving at least 20% of your monthly income."
        )

    # ==================================================
    # Monthly AI Summary
    # ==================================================
    summary = (
        f"This month you earned ₹{monthly_income:.2f}, "
        f"spent ₹{monthly_expense:.2f}, "
        f"and saved ₹{savings:.2f}. "
        f"Your financial health is '{financial_status}'."
    )

    return {
        "monthly_income": monthly_income,
        "monthly_expense": monthly_expense,
        "monthly_budget": monthly_budget,
        "savings": savings,
        "expense_ratio": expense_ratio,
        "savings_ratio": savings_ratio,
        "budget_usage": budget_usage,
        "health_score": health_score,
        "financial_status": financial_status,
        "highest_category": category,
        "highest_spending": highest_spending,
        "summary": summary,
        "tips": tips,
    }