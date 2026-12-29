document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("expenseCategoryFilter");
    const exportButton = document.getElementById("expenseExportButton");
    const message = document.getElementById("expenseFilterMessage");

    const expenses = window.ExpenseStorage?.getAll() || [];

    if (select && window.getUniqueExpenseCategories) {
        window.getUniqueExpenseCategories(expenses).forEach(category => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            select.appendChild(option);
        });
    }

    if (select) {
        select.addEventListener("change", () => {
            const filtered = select.value
                ? expenses.filter(e => e.category === select.value)
                : expenses;

            if (message) {
                message.textContent = `${filtered.length} matching expenses`;
            }
        });
    }

    if (exportButton) {
        exportButton.addEventListener("click", () => {
            window.downloadExpensesCSV?.(
                window.ExpenseStorage?.getAll() || []
            );
        });
    }
});
