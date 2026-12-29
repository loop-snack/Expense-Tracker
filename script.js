
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Expense Tracker</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h1>My Expense Tracker</h1>
        <p>Track your money, manage your expenses.</p>
    </header>

    <main>
        <section class="summary">
            <h2>My Balance</h2>
            <h3 id="balance">₹0</h3>
        </section>

        <section class="expense-form">
            <h2>Add New Expense</h2>

            <input type="text" id="expense-name" placeholder="Expense name">

            <input type="number" id="expense-amount" placeholder="Amount">

            <button id="add-expense">Add Expense</button>
        </section>

        <section class="expense-list">
            <h2>Recent Expenses</h2>
            <ul id="expenses"></ul>
        </section>
    </main>

    <script src="script.js"></script>
</body>
</html>
