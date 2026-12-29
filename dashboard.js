function buildExpenseDashboard(expenses) {
    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0), 0
    );

    const categories = {};

    expenses.forEach(expense => {
        const category = expense.category || "Other";
        categories[category] =
            (categories[category] || 0) + Number(expense.amount || 0);
    });

    return {
        total,
        count: expenses.length,
        average: expenses.length ? total / expenses.length : 0,
        categories
    };
}

if (typeof window !== "undefined") {
    window.buildExpenseDashboard = buildExpenseDashboard;
}
