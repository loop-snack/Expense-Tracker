function refreshExpenseDashboard() {
    const expenses = window.ExpenseStorage
        ? window.ExpenseStorage.getAll()
        : [];

    const data = window.buildExpenseDashboard
        ? window.buildExpenseDashboard(expenses)
        : { total: 0, count: expenses.length, average: 0 };

    const total = document.getElementById("total");
    const count = document.getElementById("count");
    const average = document.getElementById("average");

    if (total) total.textContent = data.total.toFixed(2);
    if (count) count.textContent = data.count;
    if (average) average.textContent = data.average.toFixed(2);

    return data;
}

if (typeof window !== "undefined") {
    window.refreshExpenseDashboard = refreshExpenseDashboard;
}
