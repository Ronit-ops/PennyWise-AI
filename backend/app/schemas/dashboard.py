from typing import List
from pydantic import BaseModel


class DashboardSummary(BaseModel):
    total_income: float
    total_expense: float
    current_balance: float
    income_count: int
    expense_count: int


class CategoryData(BaseModel):
    category: str
    amount: float


class MonthlyData(BaseModel):
    month: str
    income: float
    expense: float


class RecentTransaction(BaseModel):
    id: int
    title: str
    amount: float
    transaction_type: str
    category_or_source: str
    date: str


class SavingsRate(BaseModel):
    savings_rate: float
    total_income: float
    total_expense: float
    current_balance: float