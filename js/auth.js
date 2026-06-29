// LOGIN

const form = document.getElementById("loginForm");

if (localStorage.getItem("isLoggedIn")) {
    window.location.href = "dashboard.html";
}

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        document.getElementById("error").innerText =
            "Username dan Password wajib diisi";
        return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);

    window.location.href = "dashboard.html";
});