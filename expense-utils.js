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
function calculateRemainingBudget(budget, expenses) {
    return Number(budget) - calculateTotalExpenses(expenses);
}

function getBudgetStatus(budget, expenses) {
    const spent = calculateTotalExpenses(expenses);
    const remaining = Number(budget) - spent;

    return {
        budget: Number(budget),
        spent,
        remaining,
        exceeded: remaining < 0
    };
}

function getAverageExpense(expenses) {
    if (!expenses.length) return 0;

    return Number((calculateTotalExpenses(expenses) / expenses.length).toFixed(2));
}

function getSmallestExpense(expenses) {
    if (!expenses.length) return null;

    return expenses.reduce((smallest, expense) =>
        Number(expense.amount) < Number(smallest.amount) ? expense : smallest
    );
}

function getExpensesAboveAmount(expenses, amount) {
    return expenses.filter(expense => Number(expense.amount) > amount);
}
function validateExpense(expense) {
    return Boolean(
        expense.title &&
        Number(expense.amount) > 0 &&
        expense.category &&
        expense.date
    );
}

function getExpensesByCategory(expenses, category) {
    return expenses.filter(e => e.category === category);
}

function getExpensesByDateRange(expenses, start, end) {
    return expenses.filter(e => {
        const date = new Date(e.date);
        return date >= new Date(start) && date <= new Date(end);
    });
}

function getLargestCategoryExpense(expenses) {
    const totals = calculateCategoryExpenses(expenses);
    const entries = Object.entries(totals);
    if (!entries.length) return null;
    return entries.sort((a, b) => b[1] - a[1])[0];
}
function calculateDailyAverage(expenses) {
    if (!expenses.length) return 0;
    const total = calculateTotalExpenses(expenses);
    const days = new Set(expenses.map(e =>
        new Date(e.date).toDateString()
    )).size;

    return Number((total / Math.max(days, 1)).toFixed(2));
}

function getRecentExpenses(expenses, limit = 5) {
    return [...expenses]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, limit);
}

function getExpenseCountByCategory(expenses) {
    return expenses.reduce((result, expense) => {
        result[expense.category] = (result[expense.category] || 0) + 1;
        return result;
    }, {});
}

function getExpensesWithinBudget(expenses, budget) {
    return calculateTotalExpenses(expenses) <= Number(budget);
}
function getCategoryPercentage(expenses, category) {
    const total = calculateTotalExpenses(expenses);
    if (!total) return 0;

    const amount = calculateTotalExpenses(
        getExpensesByCategory(expenses, category)
    );

    return Number((amount / total * 100).toFixed(2));
}

function getExpenseRange(expenses) {
    if (!expenses.length) return { minimum: 0, maximum: 0 };

    const amounts = expenses.map(e => Number(e.amount));

    return {
        minimum: Math.min(...amounts),
        maximum: Math.max(...amounts)
    };
}

function getExpenseCount(expenses) {
    return expenses.length;
}
function getMonthlyCategorySummary(expenses, month, year) {
    return getMonthlyExpenses(expenses, month, year)
        .reduce((summary, expense) => {
            const category = expense.category;
            summary[category] = (summary[category] || 0) + Number(expense.amount);
            return summary;
        }, {});
}

function getExpenseBudgetPercentage(expenses, budget) {
    if (Number(budget) <= 0) return 0;

    return Number((
        calculateTotalExpenses(expenses) / Number(budget) * 100
    ).toFixed(2));
}

function getExpensesSortedByAmount(expenses) {
    return [...expenses].sort(
        (a, b) => Number(b.amount) - Number(a.amount)
    );
}
function exportExpenseSummary(expenses) {
    return {
        generatedAt: new Date().toISOString(),
        totalTransactions: expenses.length,
        totalSpent: calculateTotalExpenses(expenses),
        categoryBreakdown: calculateCategoryExpenses(expenses)
    };
}

function getExpensesWithoutCategory(expenses) {
    return expenses.filter(e => !e.category);
}

function getExpensePercentage(expense, expenses) {
    const total = calculateTotalExpenses(expenses);
    return total > 0
        ? Number((Number(expense.amount) / total * 100).toFixed(2))
        : 0;
}
function getMonthlyAverage(expenses) {
    if (!expenses.length) return 0;

    const months = new Set(expenses.map(e => {
        const d = new Date(e.date);
        return `${d.getFullYear()}-${d.getMonth()}`;
    }));

    return Number((
        calculateTotalExpenses(expenses) / months.size
    ).toFixed(2));
}

function getCategoryWithHighestSpending(expenses) {
    const totals = calculateCategoryExpenses(expenses);
    const entries = Object.entries(totals);

    if (!entries.length) return null;

    return entries.sort((a, b) => b[1] - a[1])[0];
}

function getExpenseReport(expenses) {
    return {
        total: calculateTotalExpenses(expenses),
        count: expenses.length,
        average: getAverageExpense(expenses),
        categories: calculateCategoryExpenses(expenses)
    };
}
function getExpensesByAmountRange(expenses, minimum, maximum) {
    return expenses.filter(e =>
        Number(e.amount) >= minimum &&
        Number(e.amount) <= maximum
    );
}

function getExpenseFrequency(expenses) {
    return expenses.reduce((result, expense) => {
        const date = new Date(expense.date).toDateString();
        result[date] = (result[date] || 0) + 1;
        return result;
    }, {});
}

function getCategoryAverage(expenses, category) {
    const filtered = getExpensesByCategory(expenses, category);

    if (!filtered.length) return 0;

    return Number((
        calculateTotalExpenses(filtered) / filtered.length
    ).toFixed(2));
}
function getBudgetHealth(expenses, budget) {
    const spent = calculateTotalExpenses(expenses);
    const percentage = Number(budget) > 0
        ? spent / Number(budget) * 100
        : 0;

    return {
        spent,
        remaining: Number(budget) - spent,
        percentage: Number(percentage.toFixed(2)),
        exceeded: spent > Number(budget)
    };
}

function getTopExpenses(expenses, limit = 5) {
    return [...expenses]
        .sort((a, b) => Number(b.amount) - Number(a.amount))
        .slice(0, limit);
}

function getExpensesByKeyword(expenses, keyword) {
    const query = keyword.toLowerCase();

    return expenses.filter(e =>
        [e.title, e.category, e.description]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(query)
    );
}
function isValidExpenseDate(date) {
    return !Number.isNaN(new Date(date).getTime());
}

function getExpensesByYear(expenses, year) {
    return expenses.filter(e =>
        new Date(e.date).getFullYear() === year
    );
}

function getExpensesByMonth(expenses, month, year) {
    return expenses.filter(e => {
        const date = new Date(e.date);
        return date.getMonth() === month &&
            date.getFullYear() === year;
    });
}
function getUniqueExpenseCategories(expenses) {
    return [...new Set(expenses.map(e => e.category).filter(Boolean))];
}

function getExpensesByDescription(expenses, keyword) {
    const query = keyword.toLowerCase();

    return expenses.filter(e =>
        [e.title, e.description, e.category]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(query)
    );
}

function getExpensesAboveAverage(expenses) {
    if (!expenses.length) return [];

    const average = getAverageExpense(expenses);

    return expenses.filter(e => Number(e.amount) > average);
}
function validateExpense(expense) {
    const errors = [];

    if (!expense || typeof expense !== "object") {
        return ["Expense must be an object."];
    }

    if (!expense.title || !expense.title.trim()) {
        errors.push("Expense title is required.");
    }

    if (!Number.isFinite(Number(expense.amount)) ||
        Number(expense.amount) <= 0) {
        errors.push("Amount must be greater than zero.");
    }

    if (!expense.category) {
        errors.push("Category is required.");
    }

    if (expense.date && !isValidExpenseDate(expense.date)) {
        errors.push("Expense date is invalid.");
    }

    return errors;
}
function sortExpensesByDate(expenses, newestFirst = true) {
    return [...expenses].sort((a, b) =>
        newestFirst
            ? new Date(b.date) - new Date(a.date)
            : new Date(a.date) - new Date(b.date)
    );
}

function getExpensesByCategory(expenses, category) {
    return expenses.filter(e => e.category === category);
}

function getExpenseTotalForCategory(expenses, category) {
    return getExpensesByCategory(expenses, category)
        .reduce((total, expense) => total + Number(expense.amount || 0), 0);
}
