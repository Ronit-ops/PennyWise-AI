from pydantic import BaseModel


class BudgetCreate(BaseModel):
    amount: float
    month: int
    year: int


class BudgetUpdate(BaseModel):
    amount: float


class BudgetResponse(BaseModel):
    id: int
    amount: float
    month: int
    year: int

    class Config:
        from_attributes = True
class BudgetOverview(BaseModel):
    budget: float
    spent: float
    remaining: float
    utilization: float
    status: str