// HARD-CODED USER DATABASE
let users = [
    { username: "admin", password: "admin123", role: "admin", balance: 0 },
    { username: "user1", password: "user123", role: "user", balance: 5000 }
];

// LOGIN FUNCTION (AUTHENTICATION)
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let foundUser = null;

    for (let i = 0; i < users.length; i++) {
        if (users[i].username === username && users[i].password === password) {
            foundUser = users[i];
            break;
        }
    }

    if (foundUser === null) {
        alert("Invalid Username or Password");
        return;
    }

    // TOKEN GENERATION
    let token = btoa(foundUser.username + ":" + foundUser.role);

    localStorage.setItem("token", token);
    localStorage.setItem("role", foundUser.role);
    localStorage.setItem("username", foundUser.username);

    if (foundUser.role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "user.html";
    }
}

// ACCESS CONTROL
function checkAccess(requiredRole) {
    let role = localStorage.getItem("role");

    if (role !== requiredRole) {
        alert("Access Denied!");
        window.location.href = "index.html";
    }
}

// LOGOUT
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}
