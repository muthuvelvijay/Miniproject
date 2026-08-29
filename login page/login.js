// Get Login Form
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get entered values
    const userId = document.getElementById("userId").value.trim();
    const password = document.getElementById("userPassword").value;

    // Check User ID
    if (userId === "") {
        alert("Please Enter User ID");
        return;
    }

    // Check Password
    if (password === "") {
        alert("Please Enter Password");
        return;
    }

    

    // Go to Dashboard
    window.location.href = "../dashboard page/dashboard.html";

});