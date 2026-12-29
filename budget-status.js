function checkBudgetStatus(spent, budget) {
    if (budget <= 0) {
        return { status: "No budget set", remaining: 0, percentage: 0 };
    }

    const percentage = Math.round(spent / budget * 100);

    return {
        status: percentage >= 100
            ? "Budget exceeded"
            : percentage >= 80
                ? "Near budget limit"
                : "Within budget",
        remaining: budget - spent,
        percentage
    };
}

if (typeof window !== "undefined") {
    window.checkBudgetStatus = checkBudgetStatus;
}
