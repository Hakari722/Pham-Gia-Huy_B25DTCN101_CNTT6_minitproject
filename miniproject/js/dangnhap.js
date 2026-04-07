let users = JSON.parse(localStorage.getItem("users")) || [];

function handleLogin() {
    let inputEmail = document.getElementById("login-email");
    let inputPassword = document.getElementById("login-password");

    let emailError = document.getElementById("login-email-error");
    let passwordError = document.getElementById("login-password-error");

    let email = inputEmail.value.trim();
    let password = inputPassword.value.trim();

    emailError.innerText = "";
    passwordError.innerText = "";

    inputEmail.classList.remove("input-error");
    inputPassword.classList.remove("input-error");

    let isValid = true;
    if (email === "") {
        emailError.innerText = "Please enter your email ...";
        inputEmail.classList.add("input-error");
        isValid = false;
    }

    if (password === "") {
        passwordError.innerText = "Please enter your password ...";
        inputPassword.classList.add("input-error");
        isValid = false;
    }

    if (!isValid) return;

    let foundUser = users.find(user => 
        user.email === email && user.password === password
    );

    if (foundUser) {
        localStorage.setItem("currentUserId", foundUser.id);
        window.location.href = "index.html";
    } else {
        passwordError.innerText = "Email or password is incorrect";
        inputEmail.classList.add("input-error");
        inputPassword.classList.add("input-error");
    }
}