const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const dateInput = document.getElementById("expense-date");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let sortDescending = true;
let editId = null;

dateInput.value = new Date().toISOString().slice(0, 10);

function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
    const list = document.getElementById("expenses");
    const categories = document.getElementById("categories");
    const search = document.getElementById("search").value.toLowerCase();
    const filter = document.getElementById("filter-category").value;

    list.innerHTML = "";
    categories.innerHTML = "";

    let filtered = expenses.filter(expense =>
        expense.name.toLowerCase().includes(search) &&
        (filter === "All" || expense.category === filter)
    );

    filtered.sort((a, b) =>
        sortDescending ? b.amount - a.amount : a.amount - b.amount
    );

    if (filtered.length === 0) {
        list.innerHTML = "<li>No expenses found.</li>";
    }

    filtered.forEach(expense => {
        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "expense-info";

        const title = document.createElement("strong");
        title.textContent = expense.name + " — " + money(expense.amount);

        const details = document.createElement("small");
        details.textContent = expense.category + " | " + expense.date;

        info.append(title, details);

        const actions = document.createElement("div");
        actions.className = "actions";

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editExpense(expense.id);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";
        remove.onclick = () => deleteExpense(expense.id);

        actions.append(edit, remove);
        li.append(info, actions);
        list.appendChild(li);
    });

    const total = expenses.reduce((sum, item) => sum + item.amount, 0);
    const highest = expenses.length
        ? Math.max(...expenses.map(item => item.amount))
        : 0;

    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthly = expenses
        .filter(item => item.date.startsWith(currentMonth))
        .reduce((sum, item) => sum + item.amount, 0);

    document.getElementById("balance").textContent = money(total);
    document.getElementById("count").textContent = expenses.length;
    document.getElementById("highest").textContent = money(highest);
    document.getElementById("monthly").textContent = money(monthly);

    const totals = {};
    expenses.forEach(item => {
        totals[item.category] = (totals[item.category] || 0) + item.amount;
    });

    Object.entries(totals).forEach(([category, amount]) => {
        const li = document.createElement("li");
        li.textContent = category + ": " + money(amount);
        categories.appendChild(li);
    });

    if (Object.keys(totals).length === 0) {
        categories.innerHTML = "<li>No category data yet.</li>";
    }
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const expense = {
        id: editId || Date.now(),
        name: nameInput.value.trim(),
        amount: Number(amountInput.value),
        category: categoryInput.value,
        date: dateInput.value
    };

    if (!expense.name || expense.amount <= 0 || !expense.category || !expense.date) {
        alert("Please enter valid expense details.");
        return;
    }

    if (editId) {
        expenses = expenses.map(item =>
            item.id === editId ? expense : item
        );
        editId = null;
        form.querySelector("button").textContent = "Add Expense";
    } else {
        expenses.push(expense);
    }

    saveExpenses();
    form.reset();
    dateInput.value = new Date().toISOString().slice(0, 10);
    render();
});

function editExpense(id) {
    const expense = expenses.find(item => item.id === id);
    if (!expense) return;

    nameInput.value = expense.name;
    amountInput.value = expense.amount;
    categoryInput.value = expense.category;
    dateInput.value = expense.date;
    editId = id;
    form.querySelector("button").textContent = "Update Expense";
    form.scrollIntoView({ behavior: "smooth" });
}

function deleteExpense(id) {
    if (!confirm("Delete this expense?")) return;

    expenses = expenses.filter(item => item.id !== id);
    saveExpenses();
    render();
}

document.getElementById("search").addEventListener("input", render);
document.getElementById("filter-category").addEventListener("change", render);

document.getElementById("sort").addEventListener("click", () => {
    sortDescending = !sortDescending;
    document.getElementById("sort").textContent =
        sortDescending ? "Sort: Highest First" : "Sort: Lowest First";
    render();
});

document.getElementById("clear-all").addEventListener("click", () => {
    if (!confirm("Are you sure you want to delete all expenses?")) return;

    expenses = [];
    saveExpenses();
    render();
});

render();

// Export transactions as a JSON backup
function exportBackup() {
    const data = localStorage.getItem("expenses") || "[]";
    const blob = new Blob([data], {type: "application/json"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "expense-backup.json";
    link.click();
    URL.revokeObjectURL(link.href);
}

// Calculate total expenses from transaction records
function calculateExpenseTotal(records) {
    return records
        .filter(item => Number(item.amount) > 0)
        .reduce((total, item) => total + Number(item.amount), 0);
}

// Calculate total expenses from transaction records
function calculateExpenseTotal(records) {
    return records
        .filter(item => Number(item.amount) > 0)
        .reduce((total, item) => total + Number(item.amount), 0);
}
