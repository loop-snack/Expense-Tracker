function filterExpenses(expenses, filters = {}) {
    return expenses.filter(expense => {
        if (filters.category && expense.category !== filters.category) {
            return false;
        }

        if (filters.minimum !== undefined &&
            Number(expense.amount) < filters.minimum) {
            return false;
        }

        if (filters.maximum !== undefined &&
            Number(expense.amount) > filters.maximum) {
            return false;
        }

        if (filters.keyword) {
            const text = `${expense.title || ""} ${expense.category || ""}`.toLowerCase();
            if (!text.includes(filters.keyword.toLowerCase())) {
                return false;
            }
        }

        return true;
    });
}

if (typeof window !== "undefined") {
    window.filterExpenses = filterExpenses;
}
