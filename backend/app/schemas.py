from datetime import date

from pydantic import BaseModel, Field


class ExpenseCreate(BaseModel):

    title: str = Field(
        min_length=1,
        max_length=100
    )

    amount: float = Field(
        gt=0
    )

    category: str = Field(
        min_length=1,
        max_length=50
    )

    expense_date: date

    description: str | None = Field(
        default=None,
        max_length=500
    )


class ExpenseUpdate(BaseModel):

    title: str | None = Field(
        default=None,
        min_length=1,
        max_length=100
    )

    amount: float | None = Field(
        default=None,
        gt=0
    )

    category: str | None = Field(
        default=None,
        min_length=1,
        max_length=50
    )

    expense_date: date | None = None

    description: str | None = Field(
        default=None,
        max_length=500
    )


class ExpenseResponse(BaseModel):

    id: int
    title: str
    amount: float
    category: str
    expense_date: date
    description: str | None

    class Config:
        from_attributes = True