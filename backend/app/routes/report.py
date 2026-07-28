from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User

from app.schemas.report import (
    ReportSummary,
    MonthlyReport,
    CategoryReport,
)

from app.services.report_service import (
    generate_expense_pdf,
    get_report_summary,
    get_monthly_report,
    get_category_report,
)

from app.services.excel_service import generate_expense_excel

router = APIRouter(
    prefix="/reports",
    tags=["Reports"],
)

# ---------------------------------------------------------
# Report Summary
# ---------------------------------------------------------
@router.get(
    "/summary",
    response_model=ReportSummary,
)
def report_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_report_summary(
        db,
        current_user.id,
    )


# ---------------------------------------------------------
# Monthly Report
# ---------------------------------------------------------
@router.get(
    "/monthly",
    response_model=list[MonthlyReport],
)
def monthly_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_monthly_report(
        db,
        current_user.id,
    )


# ---------------------------------------------------------
# Category Report
# ---------------------------------------------------------
@router.get(
    "/category",
    response_model=list[CategoryReport],
)
def category_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_category_report(
        db,
        current_user.id,
    )


# ---------------------------------------------------------
# PDF Report
# ---------------------------------------------------------
@router.get("/pdf")
def download_pdf_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    pdf = generate_expense_pdf(
        db=db,
        user_id=current_user.id,
    )

    return StreamingResponse(
        pdf,
        media_type="application/pdf",
        headers={
            "Content-Disposition": "attachment; filename=expense_report.pdf"
        },
    )


# ---------------------------------------------------------
# Excel Report
# ---------------------------------------------------------
@router.get("/excel")
def download_excel_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    excel = generate_expense_excel(
        db=db,
        user_id=current_user.id,
    )

    return StreamingResponse(
        excel,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={
            "Content-Disposition": "attachment; filename=expense_report.xlsx"
        },
    )