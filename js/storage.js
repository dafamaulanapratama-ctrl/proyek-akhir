function getTransactions() {
    return JSON.parse(localStorage.getItem("transactions")) || [];
}

function saveTransactions(data) {
    localStorage.setItem("transactions", JSON.stringify(data));
}