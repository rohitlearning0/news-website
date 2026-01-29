document.getElementById('signup-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('new-username').value;
    const password = document.getElementById('new-password').value;

    if (username && password) {
        console.log('Sign Up successful');
        alert('Sign Up successful');
        window.location.href = 'login.html'; // Redirect to login page after successful signup
    } else {
        alert('Please fill in both fields.');
    }
});
