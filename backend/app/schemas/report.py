from pydantic import BaseModel


class ReportSummary(BaseModel):
    total_income: float
    total_expense: float
    total_savings: float
    total_budget: float

    income_count: int
    expense_count: int

    budget_used_percentage: float


class MonthlyReport(BaseModel):
    month: str
    income: float
    expense: float


class CategoryReport(BaseModel):
    category: str
    amount: float