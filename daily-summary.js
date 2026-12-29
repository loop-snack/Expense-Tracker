function getDailyExpenseSummary(expenses) {
    const summary = {};

    expenses.forEach(expense => {
        const date = new Date(expense.date);
        if (Number.isNaN(date.getTime())) return;

        const key = date.toISOString().slice(0, 10);
        summary[key] = (summary[key] || 0) +
            Number(expense.amount || 0);
    });

    return Object.entries(summary)
        .map(([date, amount]) => ({ date, amount }))
        .sort((a, b) => a.date.localeCompare(b.date));
}

if (typeof window !== "undefined") {
    window.getDailyExpenseSummary = getDailyExpenseSummary;
}
