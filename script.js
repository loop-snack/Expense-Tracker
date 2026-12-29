
function updateBalance() {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);

    balance.textContent = "₹" + total.toFixed(2);

    document.getElementById("count").textContent = expenses.length;

    const highest = expenses.length
        ? Math.max(...expenses.map(item => item.amount))
        : 0;

    document.getElementById("highest").textContent = "₹" + highest;

    const currentMonth = new Date().toISOString().slice(0, 7);

    const monthlyTotal = expenses
        .filter(item => item.date.startsWith(currentMonth))
        .reduce((sum, item) => sum + item.amount, 0);

    document.getElementById("monthly").textContent = "₹" + monthlyTotal;

    const categories = {};

    expenses.forEach(item => {
        categories[item.category] = (categories[item.category] || 0) + item.amount;
    });

    const categoryList = document.getElementById("categories");
    categoryList.innerHTML = "";

    Object.entries(categories).forEach(([category, amount]) => {
        const li = document.createElement("li");
        li.textContent = `${category}: ₹${amount}`;
        categoryList.appendChild(li);
    });
}

document.getElementById("sort").addEventListener("click", () => {
    expenses.sort((a, b) => b.amount - a.amount);
    saveExpenses();
    displayExpenses();
});
