function validateBudget(amount) {
    const value = Number(amount);
    return Number.isFinite(value) && value >= 0;
}

function getBudgetSummary(expenses, budget) {
    const spent = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0), 0
    );

    const limit = Number(budget) || 0;

    return {
        budget: limit,
        spent,
        remaining: limit - spent,
        exceeded: spent > limit,
        percentage: limit > 0
            ? Math.round(spent / limit * 100)
            : 0
    };
}

if (typeof window !== "undefined") {
    window.validateBudget = validateBudget;
    window.getBudgetSummary = getBudgetSummary;
}
