

const loggedInUsername = sessionStorage.getItem("loggedInUser");

if (!loggedInUsername) {
    window.location.replace("login.html");
} else {

    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const currentUser = users.find(user =>
        user.username.toLowerCase() === loggedInUsername.toLowerCase()
    );

    if (!currentUser) {

        sessionStorage.removeItem("loggedInUser");
        window.location.replace("login.html");

    } else {

        document.getElementById("welcomeMessage").textContent =
            "Welcome, " + currentUser.fullName + "!";

        document.getElementById("displayName").textContent =
            currentUser.fullName;

        document.getElementById("displayUsername").textContent =
            currentUser.username;

        document.getElementById("displayEmail").textContent =
            currentUser.email;

        document.getElementById("profileIcon").textContent =
            currentUser.fullName.charAt(0).toUpperCase();

        const extraMessage = document.getElementById("extraMessage");

        extraMessage.innerHTML = "<p>Your account is active.</p>";

        const status = document.createElement("p");

        status.textContent = "Session verified successfully.";

        status.style.marginTop = "10px";
        status.style.color = "green";

        extraMessage.appendChild(status);

        status.addEventListener("click", function() {
            status.remove();
        });

    }

}

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function() {

    sessionStorage.removeItem("loggedInUser");

    sessionStorage.clear();

    window.location.replace("login.html");

});
