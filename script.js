// Signup functionality
function signup(event) {
    event.preventDefault();
    const username = document.getElementById("signupUsername").value;
    const password = document.getElementById("signupPassword").value;
    const message = document.getElementById("signupMessage");

    if (username && password) {
        localStorage.setItem("user", JSON.stringify({ username, password }));
        message.style.color = "green";
        message.textContent = "Signup successful! Redirecting to login...";
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
    } else {
        message.style.color = "red";
        message.textContent = "Please fill all fields.";
    }
}

// Login functionality
function login(event) {
    event.preventDefault();
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;
    const errorMessage = document.getElementById("errorMessage");

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && username === storedUser.username && password === storedUser.password) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", username);
        window.location.href = "dashboard.html";
    } else {
        errorMessage.textContent = "Invalid username or password.";
    }
}

// Load dashboard content
if (window.location.pathname.includes("dashboard.html")) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const username = localStorage.getItem("currentUser");
    const welcomeMessage = document.getElementById("welcomeMessage");

    if (isLoggedIn && username) {
        welcomeMessage.textContent = "Hello, " + username + "!";
    } else {
        window.location.href = "index.html";
    }
}

// Logout functionality
function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}
