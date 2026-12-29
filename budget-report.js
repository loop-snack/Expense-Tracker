function buildCategoryBudgetReport(expenses, budgets = {}) {
    const totals = {};

    for (const expense of expenses) {
        const category = expense.category || "Other";
        totals[category] = (totals[category] || 0) +
            Number(expense.amount || 0);
    }

    return Object.entries(totals).map(([category, spent]) => ({
        category,
        spent,
        budget: Number(budgets[category] || 0),
        remaining: Number(budgets[category] || 0) - spent
    }));
}

if (typeof window !== "undefined") {
    window.buildCategoryBudgetReport = buildCategoryBudgetReport;
}
