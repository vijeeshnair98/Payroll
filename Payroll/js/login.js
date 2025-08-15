function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let error = document.getElementById("error-msg");

    if (user === "admin" && pass === "1234") {
        window.location.href = "overview.html";
    } else {
        error.textContent = "Invalid username or password!";
    }
}
