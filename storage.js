const ExpenseStorage = {
    key: "expenseTrackerData",

    getAll() {
        try {
            return JSON.parse(localStorage.getItem(this.key)) || [];
        } catch {
            return [];
        }
    },

    save(expenses) {
        localStorage.setItem(this.key, JSON.stringify(expenses));
    },

    add(expense) {
        const expenses = this.getAll();
        expenses.push(expense);
        this.save(expenses);
        return expenses;
    },

    delete(id) {
        const expenses = this.getAll()
            .filter(e => String(e.id) !== String(id));
        this.save(expenses);
        return expenses;
    }
};

if (typeof window !== "undefined") {
    window.ExpenseStorage = ExpenseStorage;
}
