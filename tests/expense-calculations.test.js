const test = require("node:test");
const assert = require("node:assert/strict");

function calculateTotal(expenses) {
    return expenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0), 0
    );
}

test("calculates total expenses", () => {
    assert.equal(calculateTotal([
        { amount: 100 },
        { amount: 250 },
        { amount: 50 }
    ]), 400);
});

test("returns zero for no expenses", () => {
    assert.equal(calculateTotal([]), 0);
});

test("handles numeric amounts stored as strings", () => {
    assert.equal(calculateTotal([
        { amount: "120" },
        { amount: "80" }
    ]), 200);
});
