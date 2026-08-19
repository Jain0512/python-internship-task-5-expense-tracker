const API_URL = "http://127.0.0.1:8000";


const expenseForm =
    document.getElementById("expenseForm");

const expenseTableBody =
    document.getElementById(
        "expenseTableBody"
    );

const totalExpenses =
    document.getElementById(
        "totalExpenses"
    );

const expenseCount =
    document.getElementById(
        "expenseCount"
    );

const topCategory =
    document.getElementById(
        "topCategory"
    );

const filterCategory =
    document.getElementById(
        "filterCategory"
    );

const message =
    document.getElementById(
        "message"
    );

const refreshButton =
    document.getElementById(
        "refreshButton"
    );


let expenses = [];

let messageTimer = null;


/* ---------------------------------
   Utility Functions
---------------------------------- */


function showMessage(
    text,
    type = "success"
) {

    message.textContent = text;

    message.className =
        `message ${type}`;


    if (messageTimer) {
        clearTimeout(messageTimer);
    }


    messageTimer = setTimeout(
        () => {

            message.textContent = "";

            message.className =
                "message";

        },
        3000
    );
}


function escapeHtml(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


function formatCurrency(amount) {

    return `₹${Number(amount).toFixed(2)}`;
}


/* ---------------------------------
   Load Expenses
---------------------------------- */


async function loadExpenses() {

    try {

        const response =
            await fetch(
                `${API_URL}/expenses`
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load expenses."
            );
        }


        expenses =
            await response.json();


        renderExpenses();

        updateCategorySummary();

        await loadTotal();

    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


/* ---------------------------------
   Load Total
---------------------------------- */


async function loadTotal() {

    try {

        const response =
            await fetch(
                `${API_URL}/expenses/summary/total`
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load total."
            );
        }


        const data =
            await response.json();


        totalExpenses.textContent =
            formatCurrency(
                data.total_expenses
            );


        expenseCount.textContent =
            expenses.length;

    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


/* ---------------------------------
   Category Summary
---------------------------------- */


function updateCategorySummary() {

    const categoryTotals = {};


    expenses.forEach(
        expense => {

            const category =
                expense.category;


            if (
                !categoryTotals[category]
            ) {

                categoryTotals[category] =
                    0;
            }


            categoryTotals[category] +=
                Number(
                    expense.amount
                );
        }
    );


    const categories =
        Object.entries(
            categoryTotals
        );


    if (
        categories.length === 0
    ) {

        topCategory.textContent =
            "-";

        return;
    }


    categories.sort(
        (a, b) =>
            b[1] - a[1]
    );


    topCategory.textContent =
        `${categories[0][0]} — ${formatCurrency(
            categories[0][1]
        )}`;
}


/* ---------------------------------
   Render Expenses
---------------------------------- */


function renderExpenses() {

    const category =
        filterCategory.value;


    const filteredExpenses =
        category === "all"
            ? expenses
            : expenses.filter(
                expense =>
                    expense.category ===
                    category
            );


    if (
        filteredExpenses.length === 0
    ) {

        expenseTableBody.innerHTML = `
            <tr>
                <td
                    colspan="6"
                    class="empty-state"
                >
                    No expenses found.
                </td>
            </tr>
        `;

        return;
    }


    expenseTableBody.innerHTML =
        filteredExpenses
            .map(
                expense => `

                    <tr>

                        <td>
                            ${escapeHtml(
                                expense.title
                            )}
                        </td>


                        <td>
                            ${formatCurrency(
                                expense.amount
                            )}
                        </td>


                        <td>
                            ${escapeHtml(
                                expense.category
                            )}
                        </td>


                        <td>
                            ${escapeHtml(
                                expense.expense_date
                            )}
                        </td>


                        <td>
                            ${escapeHtml(
                                expense.description ||
                                "-"
                            )}
                        </td>


                        <td>

                            <div class="actions">

                                <button
                                    class="edit-button"
                                    onclick="
                                        editExpense(
                                            ${expense.id}
                                        )
                                    "
                                >
                                    Edit
                                </button>


                                <button
                                    class="action-button"
                                    onclick="
                                        deleteExpense(
                                            ${expense.id}
                                        )
                                    "
                                >
                                    Delete
                                </button>

                            </div>

                        </td>

                    </tr>

                `
            )
            .join("");
}


/* ---------------------------------
   Add Expense
---------------------------------- */


expenseForm.addEventListener(
    "submit",
    async event => {

        event.preventDefault();


        const expense = {

            title:
                document.getElementById(
                    "title"
                ).value.trim(),


            amount:
                Number(
                    document.getElementById(
                        "amount"
                    ).value
                ),


            category:
                document.getElementById(
                    "category"
                ).value,


            expense_date:
                document.getElementById(
                    "expenseDate"
                ).value,


            description:
                document.getElementById(
                    "description"
                ).value.trim() || null

        };


        if (
            !expense.title ||
            !expense.category ||
            !expense.expense_date
        ) {

            showMessage(
                "Please fill all required fields.",
                "error"
            );

            return;
        }


        if (
            !Number.isFinite(
                expense.amount
            ) ||
            expense.amount <= 0
        ) {

            showMessage(
                "Amount must be greater than zero.",
                "error"
            );

            return;
        }


        try {

            const response =
                await fetch(
                    `${API_URL}/expenses`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(
                                expense
                            )
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                const detail =
                    Array.isArray(
                        data.detail
                    )
                        ? data.detail
                            .map(
                                item =>
                                    item.msg
                            )
                            .join(", ")
                        : data.detail;


                throw new Error(
                    detail ||
                    "Failed to add expense."
                );
            }


            expenseForm.reset();


            setTodayDate();


            showMessage(
                "Expense added successfully."
            );


            await loadExpenses();

        } catch (error) {

            showMessage(
                error.message,
                "error"
            );
        }
    }
);


/* ---------------------------------
   Edit Expense
---------------------------------- */


async function editExpense(
    expenseId
) {

    const expense =
        expenses.find(
            item =>
                item.id === expenseId
        );


    if (!expense) {

        showMessage(
            "Expense not found.",
            "error"
        );

        return;
    }


    const title =
        prompt(
            "Enter expense title:",
            expense.title
        );


    if (title === null) {
        return;
    }


    const amountInput =
        prompt(
            "Enter expense amount:",
            expense.amount
        );


    if (amountInput === null) {
        return;
    }


    const amount =
        Number(amountInput);


    if (
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        showMessage(
            "Amount must be greater than zero.",
            "error"
        );

        return;
    }


    const category =
        prompt(
            "Enter category:",
            expense.category
        );


    if (category === null) {
        return;
    }


    const description =
        prompt(
            "Enter description:",
            expense.description || ""
        );


    if (description === null) {
        return;
    }


    try {

        const response =
            await fetch(
                `${API_URL}/expenses/${expenseId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({

                            title:
                                title.trim(),

                            amount:
                                amount,

                            category:
                                category.trim(),

                            expense_date:
                                expense.expense_date,

                            description:
                                description.trim() ||
                                null

                        })
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            const detail =
                Array.isArray(
                    data.detail
                )
                    ? data.detail
                        .map(
                            item =>
                                item.msg
                        )
                        .join(", ")
                    : data.detail;


            throw new Error(
                detail ||
                "Failed to update expense."
            );
        }


        showMessage(
            "Expense updated successfully."
        );


        await loadExpenses();

    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


/* ---------------------------------
   Delete Expense
---------------------------------- */


async function deleteExpense(
    expenseId
) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this expense?"
        );


    if (!confirmed) {
        return;
    }


    try {

        const response =
            await fetch(
                `${API_URL}/expenses/${expenseId}`,
                {
                    method: "DELETE"
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.detail ||
                "Failed to delete expense."
            );
        }


        showMessage(
            "Expense deleted successfully."
        );


        await loadExpenses();

    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


/* ---------------------------------
   Event Listeners
---------------------------------- */


filterCategory.addEventListener(
    "change",
    renderExpenses
);


refreshButton.addEventListener(
    "click",
    loadExpenses
);


/* ---------------------------------
   Date
---------------------------------- */


function setTodayDate() {

    const dateInput =
        document.getElementById(
            "expenseDate"
        );


    dateInput.value =
        new Date()
            .toISOString()
            .split("T")[0];
}


/* ---------------------------------
   Initial Application Load
---------------------------------- */


setTodayDate();

loadExpenses();