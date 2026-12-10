
const loginForm = document.getElementById("loginForm");

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const usernameValue = usernameInput.value.trim();
    const passwordValue = passwordInput.value;

    if (usernameValue === "" || passwordValue === "") {
        showMessage("Please enter username and password.", "error");
        return;
    }

    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const validUser = users.find(user =>
        user.username.toLowerCase() === usernameValue.toLowerCase() &&
        user.password === passwordValue
    );

    if (validUser) {

        sessionStorage.setItem("loggedInUser", validUser.username);

        showMessage("Login successful! Redirecting...", "success");

        loginForm.reset();

        setTimeout(function() {
            window.location.href = "home.html";
        }, 1000);

    } else {

        showMessage("Invalid username or password.", "error");

    }

});

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

usernameInput.onchange = function() {
    usernameInput.value = usernameInput.value.trim();
};

usernameInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        passwordInput.focus();
    }

});

loginForm.addEventListener("click", function() {
    loginForm.style.borderColor = "#667eea";
});

function showPassword() {
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
}
