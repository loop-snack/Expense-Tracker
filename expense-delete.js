function deleteStoredExpense(id) {
    const confirmed = window.confirm("Delete this expense?");

    if (!confirmed) return false;

    const expenses = window.ExpenseStorage?.getAll() || [];
    const updated = expenses.filter(
        expense => String(expense.id) !== String(id)
    );

    window.ExpenseStorage?.save(updated);
    window.refreshExpenseDashboard?.();

    return true;
}

if (typeof window !== "undefined") {
    window.deleteStoredExpense = deleteStoredExpense;
}
