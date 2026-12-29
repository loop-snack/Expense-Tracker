
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const addButton = document.getElementById("add-expense");
const expenseList = document.getElementById("expenses");
const balance = document.getElementById("balance");

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateBalance() {
    let total = 0;

    expenses.forEach(expense => {
        total += expense.amount;
    });

    balance.textContent = "₹" + total.toFixed(2);
}

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach((expense, index) => {
        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent = expense.name + " - ₹" + expense.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            expenses.splice(index, 1);
            saveExpenses();
            displayExpenses();
        });

        li.append(details, deleteButton);
        expenseList.appendChild(li);
    });

    updateBalance();
}

addButton.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid name and amount.");
        return;
    }

    expenses.push({ name, amount });

    saveExpenses();
    displayExpenses();

    nameInput.value = "";
    amountInput.value = "";
});

displayExpenses();
