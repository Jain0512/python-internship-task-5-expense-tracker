# Task 5 — Expense Tracker

## Python Development Internship — Kinetrexa Software Private Limited

**Applicant:** Sanyam Jain  
**Application ID:** KTS020260707233  
**Task:** Task 5 — Expense Tracker

---

## 1. Project Overview

This project is a full-stack Expense Tracker application consisting of a FastAPI backend, SQLite database, and browser-based frontend.

The application allows users to create, view, update, delete, filter, and summarize expenses through a simple web interface. The frontend communicates with the backend through REST APIs, while SQLAlchemy provides persistence using SQLite.

---

## 2. Key Features

- Add new expenses
- View all expenses
- View a single expense through the API
- Edit existing expenses
- Delete expenses
- Filter expenses by category
- Calculate total expenses
- Display expense count
- Display the highest-spending category
- Input validation
- REST API documentation through Swagger/OpenAPI
- SQLite persistence
- Responsive frontend
- Frontend-to-backend API integration
- Error and success messages

---

## 3. Technology Stack

### Backend

- Python 3
- FastAPI
- Uvicorn
- SQLAlchemy
- SQLite
- Pydantic

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

---

## 4. Architecture

```text
Browser Frontend
       |
       | HTTP / JSON
       v
FastAPI REST API
       |
       v
SQLAlchemy ORM
       |
       v
SQLite Database
```

The frontend does not directly access the database. All persistent operations go through the FastAPI REST API.

---

## 5. Project Structure

```text
Task_5_Expense_Tracker/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   └── schemas.py
│   │
│   ├── requirements.txt
│   └── expenses.db
│
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

The local `venv/` directory is used for development and should not be committed to GitHub.

---

## 6. Backend API

### Root

```http
GET /
```

Returns an API status response and the Swagger documentation path.

### Create Expense

```http
POST /expenses
```

Example request:

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "expense_date": "2026-08-19",
  "description": "Lunch with friends"
}
```

### Get All Expenses

```http
GET /expenses
```

Returns all stored expenses ordered by expense date.

### Get Total

```http
GET /expenses/summary/total
```

Returns the total amount of all stored expenses.

### Get One Expense

```http
GET /expenses/{expense_id}
```

Returns a specific expense.

### Update Expense

```http
PUT /expenses/{expense_id}
```

Updates an existing expense.

### Delete Expense

```http
DELETE /expenses/{expense_id}
```

Deletes an existing expense.

---

## 7. Data Model

Each expense contains:

| Field | Type | Description |
|---|---|---|
| id | Integer | Unique expense identifier |
| title | String | Expense title |
| amount | Float | Expense amount |
| category | String | Expense category |
| expense_date | Date | Date of expense |
| description | String/Null | Optional description |

---

## 8. Validation

Pydantic validation is used by the backend.

Examples:

- Title must not be empty.
- Title has a maximum length of 100 characters.
- Amount must be greater than zero.
- Category must not be empty.
- Description has a maximum length of 500 characters.
- Expense date must be a valid date.

Invalid requests return an appropriate validation response, such as HTTP `422`.

---

## 9. Frontend

The frontend is implemented using plain HTML, CSS, and JavaScript.

### Dashboard

Displays:

- Total expenses
- Number of expenses
- Top spending category

### Expense Form

Allows the user to enter:

- Title
- Amount
- Category
- Date
- Description

### Expense Table

Displays:

- Title
- Amount
- Category
- Date
- Description
- Edit action
- Delete action

### Filtering

Expenses can be filtered by category without making a separate database request.

### Edit

The frontend uses the backend `PUT /expenses/{expense_id}` endpoint to update an expense.

### Delete

The frontend uses the backend `DELETE /expenses/{expense_id}` endpoint and asks for confirmation before deletion.

---

## 10. Running the Backend

Open a terminal in the `backend` directory.

Create the virtual environment:

```powershell
python -m venv venv
```

Activate it:

```powershell
.env\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r requirements.txt
```

Start the server:

```powershell
uvicorn app.main:app --reload
```

The API will be available at:

```text
http://127.0.0.1:8000
```

Swagger/OpenAPI documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 11. Running the Frontend

After starting the FastAPI backend, open:

```text
frontend/index.html
```

in a web browser.

The JavaScript frontend communicates with:

```text
http://127.0.0.1:8000
```

---

## 12. Testing Performed

The following backend tests were completed:

| Test | Result |
|---|---|
| Create expense | Passed |
| Get all expenses | Passed |
| Get total expenses | Passed |
| Get individual expense | Passed |
| Update expense | Passed |
| Delete expense | Passed |
| Deleted expense returns 404 | Passed |
| Invalid amount validation | Passed |
| Non-existent expense returns 404 | Passed |

Frontend testing included:

| Test | Result |
|---|---|
| Existing expenses displayed | Passed |
| Add expense from frontend | Passed |
| Refresh/persistent data | Passed |
| Delete from frontend | Passed |
| Category filtering | Passed |
| Edit expense | Passed |
| Total updates | Passed |
| Expense count updates | Passed |
| Top category calculation | Passed |
| Frontend/backend integration | Passed |

---

## 13. Error Handling

The API returns appropriate errors for invalid operations.

Examples:

```text
404 — Expense not found
422 — Invalid request data
```

The frontend also displays user-friendly success and error messages.

---

## 14. Security and Deployment Notes

This project is designed as a local internship demonstration.

Before production deployment, the following should be considered:

- Configure CORS explicitly for the production frontend domain.
- Use environment-based configuration.
- Use a production database such as PostgreSQL when appropriate.
- Add authentication and authorization if multiple users are supported.
- Serve the application over HTTPS.
- Use proper secret management.
- Validate and sanitize production inputs.
- Configure production logging and monitoring.

The current application is intentionally simple and does not claim multi-user authentication.

---

## 15. Future Enhancements

Possible improvements include:

- User authentication
- Monthly/weekly expense reports
- Expense charts
- Date-range filtering
- CSV/PDF export
- Budget management
- Recurring expenses
- PostgreSQL
- React frontend
- Automated tests
- Docker deployment
- Cloud deployment

---

## 16. Author

**Sanyam Jain**  
B.Tech — Computer Science & Engineering (AI & ML)

**Task 5 Status:** Completed and tested locally.
