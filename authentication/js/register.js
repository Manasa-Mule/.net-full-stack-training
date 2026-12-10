
const registerForm = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.getElementById("message");

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nameValue = fullName.value.trim();
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;

    if (
        nameValue === "" ||
        usernameValue === "" ||
        emailValue === "" ||
        passwordValue === "" ||
        confirmValue === ""
    ) {
        showMessage("Please fill all the fields.", "error");
        return;
    }

    if (!/^[A-Za-z ]+$/.test(nameValue)) {
        showMessage("Enter a valid full name.", "error");
        return;
    }

    if (!/^[A-Za-z0-9_]{3,20}$/.test(usernameValue)) {
        showMessage("Username must be 3-20 characters and contain only letters, numbers or underscores.", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        showMessage("Please enter a valid email address.", "error");
        return;
    }

    if (passwordValue.length < 6) {
        showMessage("Password must contain at least 6 characters.", "error");
        return;
    }

    if (passwordValue !== confirmValue) {
        showMessage("Passwords do not match.", "error");
        return;
    }

    let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const existingUser = users.find(user =>
        user.username.toLowerCase() === usernameValue.toLowerCase() ||
        user.email.toLowerCase() === emailValue.toLowerCase()
    );

    if (existingUser) {
        showMessage("Username or email already exists.", "error");
        return;
    }

    const newUser = {
        fullName: nameValue,
        username: usernameValue,
        email: emailValue,
        password: passwordValue
    };

    users.push(newUser);

    localStorage.setItem("registeredUsers", JSON.stringify(users));

    showMessage("Registration successful! Redirecting to login...", "success");

    registerForm.reset();

    setTimeout(function() {
        window.location.href = "login.html";
    }, 1500);

});

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

fullName.onchange = function() {
    fullName.value = fullName.value.trim();
};

password.addEventListener("keyup", function() {

    if (password.value.length < 6) {
        password.style.borderColor = "red";
    } else {
        password.style.borderColor = "green";
    }

});

confirmPassword.addEventListener("keyup", function() {

    if (confirmPassword.value !== password.value) {
        confirmPassword.style.borderColor = "red";
    } else {
        confirmPassword.style.borderColor = "green";
    }

});

fullName.addEventListener("mouseenter", function() {
    fullName.style.backgroundColor = "#f0f2ff";
});

fullName.addEventListener("mouseleave", function() {
    fullName.style.backgroundColor = "white";
});

function showPasswordRules() {
    showMessage("Password must contain at least 6 characters.", "success");
}
