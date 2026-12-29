function calculateMonthlySpending(expenses, year, month) {
    return expenses
        .filter(expense => {
            const date = new Date(expense.date);
            return date.getFullYear() === year &&
                date.getMonth() === month;
        })
        .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
}

function compareMonthlySpending(expenses, year, month) {
    const current = calculateMonthlySpending(expenses, year, month);
    const previousMonth = month === 0 ? 11 : month - 1;
    const previousYear = month === 0 ? year - 1 : year;

    const previous = calculateMonthlySpending(
        expenses, previousYear, previousMonth
    );

    return {
        current,
        previous,
        difference: current - previous
    };
}

if (typeof window !== "undefined") {
    window.calculateMonthlySpending = calculateMonthlySpending;
    window.compareMonthlySpending = compareMonthlySpending;
}
