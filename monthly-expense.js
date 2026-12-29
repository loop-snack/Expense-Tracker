function calculateMonthlyExpense(expenses, month, year) {
    return expenses.reduce((total, expense) => {
        const date = new Date(expense.date);
        if (
            date.getMonth() === month &&
            date.getFullYear() === year
        ) {
            return total + Number(expense.amount || 0);
        }
        return total;
    }, 0);
}

if (typeof window !== "undefined") {
    window.calculateMonthlyExpense = calculateMonthlyExpense;
}
