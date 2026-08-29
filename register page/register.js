// ==============================
// REGISTER
// ==============================

function registerUser(event) {
    event.preventDefault();

    let inputs = document.querySelectorAll(".form-box input");

    let username = inputs[0].value;
    let email = inputs[1].value;
    let phone = inputs[2].value;
    let password = inputs[3].value;

    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("password", password);

    alert("Registration Successful!");

    window.location.href = "../login page/login.html";
}


// ==============================
// LOGIN
// ==============================

function loginUser(event) {
    event.preventDefault();

    let email = document.querySelector("#loginEmail").value;
    let password = document.querySelector("#loginPassword").value;

    let savedEmail = localStorage.getItem("email");
    let savedPassword = localStorage.getItem("password");

    if (email === savedEmail && password === savedPassword) {
        alert("Login Successful!");

        window.location.href = "../dashboard page/dashboard.html";
    } 
    else {
        alert("Invalid Email or Password!");
        

    }
    
}


// ==============================
// LOGOUT
// ==============================

function logoutUser() {

    alert("Logout Successful!");

    window.location.href = "../login page/login.html";
}