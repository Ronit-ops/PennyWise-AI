from fastapi import HTTPException, status
from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app.models.expense import Expense
from app.schemas.expense import ExpenseCreate, ExpenseUpdate


# ------------------------------------
# Create Expense
# ------------------------------------
def create_expense(
    db: Session,
    expense: ExpenseCreate,
    user_id: int,
):
    new_expense = Expense(
        title=expense.title,
        amount=expense.amount,
        category=expense.category,
        description=expense.description,
        expense_date=expense.expense_date,
        user_id=user_id,
    )

    db.add(new_expense)
    db.commit()
    db.refresh(new_expense)

    return new_expense


# ------------------------------------
# Get All Expenses
# ------------------------------------
def get_all_expenses(
    db: Session,
    user_id: int,
):
    return (
        db.query(Expense)
        .filter(Expense.user_id == user_id)
        .order_by(Expense.expense_date.desc())
        .all()
    )


# ------------------------------------
# Get Expense By ID
# ------------------------------------
def get_expense_by_id(
    db: Session,
    expense_id: int,
    user_id: int,
):
    expense = (
        db.query(Expense)
        .filter(
            Expense.id == expense_id,
            Expense.user_id == user_id,
        )
        .first()
    )

    if not expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found",
        )

    return expense


# ------------------------------------
# Update Expense
# ------------------------------------
def update_expense(
    db: Session,
    expense_id: int,
    expense_data: ExpenseUpdate,
    user_id: int,
):
    expense = (
        db.query(Expense)
        .filter(
            Expense.id == expense_id,
            Expense.user_id == user_id,
        )
        .first()
    )

    if not expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found",
        )

    update_data = expense_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(expense, key, value)

    db.commit()
    db.refresh(expense)

    return expense


# ------------------------------------
# Delete Expense
# ------------------------------------
def delete_expense(
    db: Session,
    expense_id: int,
    user_id: int,
):
    expense = (
        db.query(Expense)
        .filter(
            Expense.id == expense_id,
            Expense.user_id == user_id,
        )
        .first()
    )

    if not expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found",
        )

    db.delete(expense)
    db.commit()

    return {"message": "Expense deleted successfully"}


# ------------------------------------
# Search + Filter + Sort + Pagination
# ------------------------------------
def search_expenses(
    db: Session,
    user_id: int,
    search: str = None,
    category: str = None,
    start_date=None,
    end_date=None,
    sort: str = "latest",
    page: int = 1,
    limit: int = 10,
):
    query = db.query(Expense).filter(
        Expense.user_id == user_id
    )

    if search:
        query = query.filter(
            or_(
                Expense.title.ilike(f"%{search}%"),
                Expense.description.ilike(f"%{search}%"),
            )
        )

    if category:
        query = query.filter(
            Expense.category == category
        )

    if start_date:
        query = query.filter(
            Expense.expense_date >= start_date
        )

    if end_date:
        query = query.filter(
            Expense.expense_date <= end_date
        )

    if sort == "amount_asc":
        query = query.order_by(
            Expense.amount.asc()
        )

    elif sort == "amount_desc":
        query = query.order_by(
            Expense.amount.desc()
        )

    elif sort == "oldest":
        query = query.order_by(
            Expense.expense_date.asc()
        )

    else:
        query = query.order_by(
            Expense.expense_date.desc()
        )

    total = query.count()

    expenses = (
        query.offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    return {
        "page": page,
        "limit": limit,
        "total": total,
        "total_pages": (total + limit - 1) // limit,
        "data": expenses,
    }


# ------------------------------------
# Monthly Expense Report
# ------------------------------------
def monthly_expense_report(
    db: Session,
    user_id: int,
):
    report = (
        db.query(
            func.to_char(
                Expense.expense_date,
                "YYYY-MM",
            ).label("month"),
            func.sum(Expense.amount).label("total"),
        )
        .filter(Expense.user_id == user_id)
        .group_by(
            func.to_char(
                Expense.expense_date,
                "YYYY-MM",
            )
        )
        .order_by(
            func.to_char(
                Expense.expense_date,
                "YYYY-MM",
            )
        )
        .all()
    )

    return [
        {
            "month": row.month,
            "total": float(row.total),
        }
        for row in report
    ]


# ------------------------------------
# Category-wise Expense Report
# ------------------------------------
def category_expense_report(
    db: Session,
    user_id: int,
):
    report = (
        db.query(
            Expense.category,
            func.sum(Expense.amount).label("total"),
        )
        .filter(Expense.user_id == user_id)
        .group_by(Expense.category)
        .order_by(func.sum(Expense.amount).desc())
        .all()
    )

    return [
        {
            "category": row.category,
            "total": float(row.total),
        }
        for row in report
    ]