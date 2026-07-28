from io import BytesIO
from collections import defaultdict

from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import (
    SimpleDocTemplate,
    Table,
    TableStyle,
    Paragraph,
    Spacer,
)
from reportlab.lib.units import inch

from sqlalchemy.orm import Session

from app.models.expense import Expense
from app.models.income import Income
from app.models.budget import Budget


# =====================================================
# PDF REPORT
# =====================================================
def generate_expense_pdf(
    db: Session,
    user_id: int,
):
    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .order_by(Expense.expense_date.desc())
        .all()
    )

    buffer = BytesIO()

    doc = SimpleDocTemplate(buffer)

    styles = getSampleStyleSheet()

    elements = []

    title = Paragraph(
        "<b>PennyWise AI - Expense Report</b>",
        styles["Title"],
    )

    elements.append(title)
    elements.append(Spacer(1, 0.30 * inch))

    data = [
        [
            "Title",
            "Category",
            "Amount",
            "Date",
        ]
    ]

    total = 0

    for expense in expenses:
        total += expense.amount

        data.append(
            [
                expense.title,
                expense.category,
                f"₹ {expense.amount}",
                expense.expense_date.strftime("%d-%m-%Y"),
            ]
        )

    data.append(
        [
            "",
            "",
            "Total",
            f"₹ {total}",
        ]
    )

    table = Table(data)

    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.darkblue),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("BACKGROUND", (0, 1), (-1, -2), colors.beige),
                ("GRID", (0, 0), (-1, -1), 1, colors.black),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("BOTTOMPADDING", (0, 0), (-1, 0), 10),
                ("BACKGROUND", (0, -1), (-1, -1), colors.lightgrey),
                ("FONTNAME", (0, -1), (-1, -1), "Helvetica-Bold"),
                ("ALIGN", (0, 0), (-1, -1), "CENTER"),
            ]
        )
    )

    elements.append(table)

    doc.build(elements)

    buffer.seek(0)

    return buffer


# =====================================================
# REPORT SUMMARY
# =====================================================
def get_report_summary(
    db: Session,
    user_id: int,
):
    incomes = (
        db.query(Income)
        .filter(Income.user_id == user_id)
        .all()
    )

    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .all()
    )

    budgets = (
        db.query(Budget)
        .filter(Budget.user_id == user_id)
        .all()
    )

    total_income = sum(i.amount for i in incomes)
    total_expense = sum(e.amount for e in expenses)
    total_budget = sum(b.amount for b in budgets)

    savings = total_income - total_expense

    budget_percentage = (
        (total_expense / total_budget) * 100
        if total_budget > 0
        else 0
    )

    return {
        "total_income": total_income,
        "total_expense": total_expense,
        "total_savings": savings,
        "total_budget": total_budget,
        "income_count": len(incomes),
        "expense_count": len(expenses),
        "budget_used_percentage": round(
            budget_percentage,
            2,
        ),
    }


# =====================================================
# MONTHLY REPORT
# =====================================================
def get_monthly_report(
    db: Session,
    user_id: int,
):
    monthly = defaultdict(
        lambda: {
            "income": 0,
            "expense": 0,
        }
    )

    incomes = (
        db.query(Income)
        .filter(Income.user_id == user_id)
        .all()
    )

    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .all()
    )

    for income in incomes:
        month = income.income_date.strftime("%B")
        monthly[month]["income"] += income.amount

    for expense in expenses:
        month = expense.expense_date.strftime("%B")
        monthly[month]["expense"] += expense.amount

    result = []

    for month, values in monthly.items():
        result.append(
            {
                "month": month,
                "income": values["income"],
                "expense": values["expense"],
            }
        )

    return result


# =====================================================
# CATEGORY REPORT
# =====================================================
def get_category_report(
    db: Session,
    user_id: int,
):
    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .all()
    )

    categories = defaultdict(float)

    for expense in expenses:
        categories[expense.category] += expense.amount

    result = []

    for category, amount in categories.items():
        result.append(
            {
                "category": category,
                "amount": amount,
            }
        )

    return result