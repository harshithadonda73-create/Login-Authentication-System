function register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user == "" || pass == "") {
        document.getElementById("msg").innerText = "Fill all fields!";
    }
    else if (pass.length < 8 || !/[0-9]/.test(pass)) {
        document.getElementById("msg").innerText = "Password needs 8 characters and 1 number!";
    }
    else if (localStorage.getItem(user)) {
        document.getElementById("msg").innerText = "User already exists!";
    }
    else {
        localStorage.setItem(user, pass);
        alert("Registration Successful!");
        showLogin();
    }
}
function showLogin() {
    document.getElementById("register").style.display = "none";
    document.getElementById("login").style.display = "block";
}
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if (user == "" || pass == "") {
        document.getElementById("loginMsg").innerText = "Fill all fields!";
    }
    else if (localStorage.getItem(user) == pass) {
        sessionStorage.setItem("login", "yes");
        showHome();
    }
    else {
        document.getElementById("loginMsg").innerText = "Invalid username or password!";
    }
}
function showHome() {
    document.getElementById("register").style.display = "none";
    document.getElementById("login").style.display = "none";
    document.getElementById("home").style.display = "block";
}

function logout() {
    sessionStorage.removeItem("login");
    document.getElementById("home").style.display = "none";
    document.getElementById("login").style.display = "block";
}

// Check login session
if (sessionStorage.getItem("login") == "yes") {
    showHome();
}
