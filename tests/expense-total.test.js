const test = require("node:test");
const assert = require("node:assert/strict");

function calculateTotal(expenses) {
    return expenses.reduce((sum, e) => sum + Number(e.amount), 0);
}

test("calculates total expenses", () => {
    assert.equal(calculateTotal([
        { amount: 100 },
        { amount: 200 },
        { amount: 50 }
    ]), 350);
});

test("returns zero for empty expenses", () => {
    assert.equal(calculateTotal([]), 0);
});

test("handles numeric string amounts", () => {
    assert.equal(calculateTotal([
        { amount: "100" },
        { amount: "50" }
    ]), 150);
});
