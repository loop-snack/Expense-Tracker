function updateStoredExpense(id, changes) {
    const expenses = window.ExpenseStorage?.getAll() || [];

    const updated = expenses.map(expense =>
        String(expense.id) === String(id)
            ? { ...expense, ...changes, id: expense.id }
            : expense
    );

    window.ExpenseStorage?.save(updated);
    window.refreshExpenseDashboard?.();

    return updated;
}

if (typeof window !== "undefined") {
    window.updateStoredExpense = updateStoredExpense;
}
