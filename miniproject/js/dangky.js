// let users = JSON.parse(localStorage.getItem("users")) || [];
let inputEmail = document.getElementById("enter-email");
let inputPassword = document.getElementById("enter-password");
let inputConfirmPassword = document.getElementById("confirm-password");
let emailError = document.getElementById("email-error");
let passwordError = document.getElementById("password-error");
let confirmError = document.getElementById("confirm-error");


inputEmail.addEventListener("input", validateEmail);
inputPassword.addEventListener("input", validatePassword);
inputConfirmPassword.addEventListener("input", validateConfirm);
inputPassword.addEventListener("input", validateConfirm);

function validateEmail() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let email = inputEmail.value.trim();

    emailError.innerText = "";
    inputEmail.classList.remove("input-error");

    if (email === "") {
        emailError.innerText = "Email không được để trống";
        inputEmail.classList.add("input-error");
        return false;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        emailError.innerText = "Email không đúng định dạng";
        inputEmail.classList.add("input-error");
        return false;
    }

    let isExist = users.some(user => user.email === email);
    if (isExist) {
        emailError.innerText = "Email đã tồn tại";
        inputEmail.classList.add("input-error");
        return false;
    }

    return true;
}


function validatePassword() {
    let password = inputPassword.value;

    passwordError.innerText = "";
    inputPassword.classList.remove("input-error");

    if (password.length < 6) {
        passwordError.innerText = "Mật khẩu phải từ 6 ký tự";
        inputPassword.classList.add("input-error");
        return false;
    }

    return true;
}


function validateConfirm() {
    let password = inputPassword.value;
    let confirmPassword = inputConfirmPassword.value;

    confirmError.innerText = "";
    inputConfirmPassword.classList.remove("input-error");

    if (confirmPassword === "") {
        confirmError.innerText = "Bạn phải nhập lại mật khẩu";
        inputConfirmPassword.classList.add("input-error");
        return false;
    }

    if (confirmPassword !== password) {
        confirmError.innerText = "Mật khẩu không trùng";
        inputConfirmPassword.classList.add("input-error");
        return false;
    }

    return true;
}

function generateUserId(users) {
    if (users.length === 0) return 1;
    return Math.max(...users.map(u => u.id)) + 1;
}

function addRegister() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let isEmailValid = validateEmail();
    let isPasswordValid = validatePassword();
    let isConfirmValid = validateConfirm();

    if (!isEmailValid || !isPasswordValid || !isConfirmValid) {
        return;
    }

    let newUser = {
        id: generateUserId(users),
        fullName: "",
        email: inputEmail.value.trim(),
        password: inputPassword.value,
        phone: "",
        gender: true,
        status: true
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    // localStorage.setItem("currentUserId", newUser.id);
    window.location.href = "dangnhap.html";
}
