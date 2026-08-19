from datetime import date

from sqlalchemy import Column, Date, Float, Integer, String

from .database import Base


class Expense(Base):
    """Database model for an expense."""

    __tablename__ = "expenses"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    title = Column(
        String(100),
        nullable=False
    )

    amount = Column(
        Float,
        nullable=False
    )

    category = Column(
        String(50),
        nullable=False
    )

    expense_date = Column(
        Date,
        nullable=False,
        default=date.today
    )

    description = Column(
        String(500),
        nullable=True
    )