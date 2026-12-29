const test = require("node:test");
const assert = require("node:assert/strict");

function calculateAverage(expenses) {
    if (!expenses.length) return 0;

    return expenses.reduce(
        (sum, item) => sum + Number(item.amount || 0), 0
    ) / expenses.length;
}

test("calculates average expense", () => {
    assert.equal(
        calculateAverage([{ amount: 100 }, { amount: 200 }]),
        150
    );
});

test("handles an empty expense list", () => {
    assert.equal(calculateAverage([]), 0);
});
