from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User

from app.services.report_service import generate_expense_pdf
from app.services.excel_service import generate_expense_excel

router = APIRouter(
    prefix="/reports",
    tags=["Reports"],
)


# ------------------------------------
# Download PDF Report
# ------------------------------------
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


# ------------------------------------
# Download Excel Report
# ------------------------------------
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