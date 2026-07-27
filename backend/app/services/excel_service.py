from io import BytesIO

from openpyxl import Workbook
from openpyxl.styles import Font
from openpyxl.utils import get_column_letter
from sqlalchemy.orm import Session

from app.models.expense import Expense


def generate_expense_excel(
    db: Session,
    user_id: int,
):
    expenses = (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .order_by(Expense.expense_date.desc())
        .all()
    )

    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Expenses"

    headers = [
        "Title",
        "Category",
        "Amount",
        "Description",
        "Date",
    ]

    for column, header in enumerate(headers, start=1):
        cell = sheet.cell(row=1, column=column)
        cell.value = header
        cell.font = Font(bold=True)

    total = 0

    for row, expense in enumerate(expenses, start=2):
        sheet.cell(row=row, column=1).value = expense.title
        sheet.cell(row=row, column=2).value = expense.category
        sheet.cell(row=row, column=3).value = float(expense.amount)
        sheet.cell(row=row, column=4).value = expense.description
        sheet.cell(row=row, column=5).value = expense.expense_date.strftime("%d-%m-%Y")

        total += float(expense.amount)

    total_row = len(expenses) + 2

    sheet.cell(row=total_row, column=2).value = "Total"
    sheet.cell(row=total_row, column=3).value = total

    sheet.cell(row=total_row, column=2).font = Font(bold=True)
    sheet.cell(row=total_row, column=3).font = Font(bold=True)

    for column in range(1, 6):
        sheet.column_dimensions[get_column_letter(column)].width = 20

    output = BytesIO()
    workbook.save(output)
    output.seek(0)

    return output