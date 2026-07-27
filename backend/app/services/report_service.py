from io import BytesIO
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