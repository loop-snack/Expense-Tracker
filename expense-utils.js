function calculateTotalExpenses(expenses) {
    return expenses.reduce((total, expense) =>
        total + Number(expense.amount), 0
    );
}

function calculateCategoryExpenses(expenses) {
    return expenses.reduce((result, expense) => {
        const category = expense.category;
        result[category] = (result[category] || 0) + Number(expense.amount);
        return result;
    }, {});
}

function getHighestExpense(expenses) {
    if (!expenses.length) return null;

    return expenses.reduce((highest, expense) =>
        Number(expense.amount) > Number(highest.amount) ? expense : highest
    );
}

function getMonthlyExpenses(expenses, month, year) {
    return expenses.filter(expense => {
        const date = new Date(expense.date);
        return date.getMonth() === month && date.getFullYear() === year;
    });
}

function getExpenseStatistics(expenses) {
    return {
        total: expenses.length,
        totalAmount: calculateTotalExpenses(expenses),
        highestExpense: getHighestExpense(expenses)
    };
}
