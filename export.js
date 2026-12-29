function exportExpensesToCSV(expenses) {
    const headers = ["ID", "Title", "Amount", "Category", "Date"];

    const rows = expenses.map(e => [
        e.id ?? "",
        e.title ?? "",
        e.amount ?? 0,
        e.category ?? "",
        e.date ?? ""
    ]);

    const escape = value =>
        '"' + String(value).replace(/"/g, '""') + '"';

    return [headers, ...rows]
        .map(row => row.map(escape).join(","))
        .join("\n");
}

function downloadExpensesCSV(expenses) {
    const blob = new Blob([exportExpensesToCSV(expenses)], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "expenses.csv";
    link.click();
    URL.revokeObjectURL(url);
}

if (typeof window !== "undefined") {
    window.exportExpensesToCSV = exportExpensesToCSV;
    window.downloadExpensesCSV = downloadExpensesCSV;
}
