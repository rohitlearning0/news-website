document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Prevent form from submitting the default way

        // Get values from the input fields
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        // Simple validation
        if (username === "" || password === "") {
            alert("Both username and password are required.");
            return;
        }

        // Simulate a login process
        if (username === "shubham" && password === "shubham123") {
            // Redirect to the main page after successful login
            window.location.href = "index.html";
        } else {
            // Show an alert for incorrect credentials
            alert("Invalid username or password.");
        }
    });
});