from pydantic import BaseModel


class AIInsightResponse(BaseModel):
    monthly_income: float
    monthly_expense: float
    monthly_budget: float
    savings: float
    expense_ratio: float
    savings_ratio: float
    budget_usage: float
    health_score: int
    financial_status: str
    highest_category: str
    highest_spending: float
    summary: str
    tips: list[str]