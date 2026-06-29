// CEK LOGIN

if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
}

document.getElementById("userName").textContent =
    localStorage.getItem("username");

function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");

    window.location.href = "index.html";
}

let transactions = getTransactions();

const ctx = document.getElementById("financeChart");

const chart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["Pemasukan", "Pengeluaran"],
        datasets: [{
            data: [0, 0]
        }]
    }
});

function formatRupiah(number) {
    return "Rp " + number.toLocaleString("id-ID");
}

function renderTable(data = transactions) {

    const table = document.getElementById("transactionTable");

    table.innerHTML = "";

    data.forEach((item, index) => {

        table.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${item.date}</td>
            <td>${item.type}</td>
            <td>${item.category}</td>
            <td>${formatRupiah(item.amount)}</td>
            <td>${item.desc}</td>
            <td>
                <button onclick="deleteTransaction(${item.id})">
                Hapus
                </button>
            </td>
        </tr>
        `;
    });

    updateSummary();
}

function addTransaction(
    type,
    date,
    category,
    amount,
    desc
) {

    if (!date ||
        !category ||
        !amount
    ) {
        alert("Lengkapi semua data");
        return;
    }

    if (Number(amount) <= 0) {
        alert("Nominal harus lebih dari 0");
        return;
    }

    transactions.push({
        id: Date.now(),
        type,
        date,
        category,
        amount: Number(amount),
        desc
    });

    saveTransactions(transactions);

    renderTable();
}

document.getElementById("incomeForm").addEventListener("submit", (e) => {

    e.preventDefault();

    const date =
        document.getElementById("incomeDate").value;

    const category =
        document.getElementById("incomeCategory").value;

    const amount =
        document.getElementById("incomeAmount").value;

    const desc =
        document.getElementById("incomeDesc").value;

    addTransaction(
        "Pemasukan",
        date,
        category,
        amount,
        desc
    );

    e.target.reset();

});

document.getElementById("expenseForm").addEventListener("submit", (e) => {

    e.preventDefault();

    const date = document.getElementById("expenseDate");

    const category = document.getElementById("expenseCategory");

    const amount = document.getElementById("expenseAmount");

    const desc = document.getElementById("expenseDesc");

    if (!date || !category || !amount || !desc) {
        alert("Ada ID form yang tidak ditemukan");
        return;
    }

    addTransaction(
        "Pengeluaran",
        date.value,
        category.value,
        amount.value,
        desc.value
    );

    e.target.reset();

});

function deleteTransaction(id) {

    transactions =
        transactions.filter(
            item => item.id !== id
        );

    saveTransactions(transactions);

    renderTable();
}

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(item => {

        if (item.type === "Pemasukan") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

    });

    let balance = income - expense;

    document.getElementById("incomeTotal").textContent =
        formatRupiah(income);

    document.getElementById("expenseTotal").textContent =
        formatRupiah(expense);

    document.getElementById("balanceTotal").textContent =
        formatRupiah(balance);

    document.getElementById("currentBalance").textContent =
        formatRupiah(balance);

    chart.data.datasets[0].data = [income, expense];

    chart.update();

    updateProgress(balance);
}

function filterTransactions() {

    const start =
        document.getElementById("startDate").value;

    const end =
        document.getElementById("endDate").value;

    const filtered =
        transactions.filter(item => {

            return item.date >= start &&
                item.date <= end;

        });

    renderTable(filtered);
}

function resetFilter() {

    renderTable();
}

function saveTarget() {

    const target =
        document.getElementById("savingTarget").value;

    localStorage.setItem(
        "savingTarget",
        target
    );

    updateProgress();
}

function updateProgress(balance = 0) {

    const target =
        Number(localStorage.getItem("savingTarget")) || 0;

    targetDisplay.textContent =
        formatRupiah(target);

    if (target === 0) return;

    let percent =
        Math.min((balance / target) * 100, 100);

    progressText.textContent =
        percent.toFixed(0) + "%";

    progressBar.style.width =
        percent + "%";
}

renderTable();