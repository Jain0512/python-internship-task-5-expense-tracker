from datetime import date

from fastapi import Depends, FastAPI, HTTPException, status
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from .models import Expense
from .schemas import (
    ExpenseCreate,
    ExpenseResponse,
    ExpenseUpdate,
)


Base.metadata.create_all(
    bind=engine
)


app = FastAPI(
    title="Expense Tracker API",
    description=(
        "REST API for managing personal expenses."
    ),
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "Expense Tracker API is running",
        "documentation": "/docs"
    }


@app.post(
    "/expenses",
    response_model=ExpenseResponse,
    status_code=status.HTTP_201_CREATED
)
def create_expense(
    expense_data: ExpenseCreate,
    db: Session = Depends(get_db)
):
    """Create a new expense."""

    expense = Expense(
        title=expense_data.title,
        amount=expense_data.amount,
        category=expense_data.category,
        expense_date=expense_data.expense_date,
        description=expense_data.description
    )

    db.add(expense)
    db.commit()
    db.refresh(expense)

    return expense


@app.get(
    "/expenses",
    response_model=list[ExpenseResponse]
)
def get_expenses(
    db: Session = Depends(get_db)
):
    """Return all expenses."""

    return db.query(
        Expense
    ).order_by(
        Expense.expense_date.desc()
    ).all()


@app.get(
    "/expenses/{expense_id}",
    response_model=ExpenseResponse
)
def get_expense(
    expense_id: int,
    db: Session = Depends(get_db)
):
    """Return one expense."""

    expense = db.query(
        Expense
    ).filter(
        Expense.id == expense_id
    ).first()

    if expense is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found"
        )

    return expense


@app.put(
    "/expenses/{expense_id}",
    response_model=ExpenseResponse
)
def update_expense(
    expense_id: int,
    expense_data: ExpenseUpdate,
    db: Session = Depends(get_db)
):
    """Update an existing expense."""

    expense = db.query(
        Expense
    ).filter(
        Expense.id == expense_id
    ).first()

    if expense is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found"
        )

    update_data = expense_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        setattr(
            expense,
            field,
            value
        )

    db.commit()
    db.refresh(expense)

    return expense


@app.delete(
    "/expenses/{expense_id}"
)
def delete_expense(
    expense_id: int,
    db: Session = Depends(get_db)
):
    """Delete an expense."""

    expense = db.query(
        Expense
    ).filter(
        Expense.id == expense_id
    ).first()

    if expense is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Expense not found"
        )

    db.delete(expense)
    db.commit()

    return {
        "message": "Expense deleted successfully"
    }


@app.get(
    "/expenses/summary/total"
)
def get_total_expenses(
    db: Session = Depends(get_db)
):
    """Return the total amount of all expenses."""

    expenses = db.query(
        Expense
    ).all()

    total = sum(
        expense.amount
        for expense in expenses
    )

    return {
        "total_expenses": round(total, 2)
    }