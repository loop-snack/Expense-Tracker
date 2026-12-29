function getExpenseInsights(expenses) {
    const totals = {};

    for (const expense of expenses) {
        const category = expense.category || "Other";
        totals[category] =
            (totals[category] || 0) + Number(expense.amount || 0);
    }

    const categories = Object.entries(totals)
        .map(([category, amount]) => ({ category, amount }))
        .sort((a, b) => b.amount - a.amount);

    return {
        categories,
        highestCategory: categories[0] || null,
        total: categories.reduce((sum, item) => sum + item.amount, 0)
    };
}

if (typeof window !== "undefined") {
    window.getExpenseInsights = getExpenseInsights;
}
