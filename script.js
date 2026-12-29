
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const dateInput = document.getElementById("expense-date");
const searchInput = document.getElementById("search");
const expenseList = document.getElementById("expenses");
const balance = document.getElementById("balance");

let editIndex = -1;

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateBalance() {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);
    balance.textContent = "₹" + total.toFixed(2);
}

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach((expense, index) => {
        if (!expense.name.toLowerCase().includes(searchInput.value.toLowerCase())) return;

        const li = document.createElement("li");
        const details = document.createElement("span");

        details.textContent = `${expense.name} | ₹${expense.amount} | ${expense.category} | ${expense.date}`;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = () => {
            nameInput.value = expense.name;
            amountInput.value = expense.amount;
            categoryInput.value = expense.category;
            dateInput.value = expense.date;
            editIndex = index;
            document.getElementById("add-expense").textContent = "Update Expense";
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = () => {
            expenses.splice(index, 1);
            saveExpenses();
            displayExpenses();
        };

        li.append(details, editButton, deleteButton);
        expenseList.appendChild(li);
    });

    updateBalance();
}

document.getElementById("add-expense").onclick = () => {
    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (!name || !Number.isFinite(amount) || amount <= 0 || !dateInput.value) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        name,
        amount,
        category: categoryInput.value,
        date: dateInput.value
    };

    if (editIndex === -1) {
        expenses.push(expense);
    } else {
        expenses[editIndex] = expense;
        editIndex = -1;
    }

    saveExpenses();
    displayExpenses();

    nameInput.value = "";
    amountInput.value = "";
    dateInput.value = "";
    document.getElementById("add-expense").textContent = "Add Expense";
};

searchInput.addEventListener("input", displayExpenses);

displayExpenses();
