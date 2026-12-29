const test = require("node:test");
const assert = require("node:assert/strict");

function filterCategory(expenses, category) {
    return expenses.filter(e => e.category === category);
}

test("filters expenses by category", () => {
    const expenses = [
        { category: "Food" },
        { category: "Travel" },
        { category: "Food" }
    ];

    assert.equal(filterCategory(expenses, "Food").length, 2);
});

test("returns empty array for unknown category", () => {
    assert.deepEqual(
        filterCategory([{ category: "Food" }], "Books"),
        []
    );
});
