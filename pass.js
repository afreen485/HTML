document.querySelector("form").addEventListener("submit", function(event) {
    const userName = document.querySelector('input[name="name"]').value.trim();
    const password = document.querySelector('input[placeholder="Set Password"]').value.trim();
    const confirmPassword = document.querySelector('input[placeholder="Confirm Password"]').value.trim();

    let isValid = true;
    let errorMessage = "";

    // Validate User Name
    if (!userName) {
        isValid = false;
        errorMessage += "User Name is required.\n";
    }

    // Validate Password
    if (!password) {
        isValid = false;
        errorMessage += "Password is required.\n";
    } else if (password.length < 6) {
        isValid = false;
        errorMessage += "Password must be at least 6 characters long.\n";
    }

    // Validate Confirm Password
    if (!confirmPassword) {
        isValid = false;
        errorMessage += "Please confirm your password.\n";
    } else if (password !== confirmPassword) {
        isValid = false;
        errorMessage += "Passwords do not match.\n";
    }

    // If not valid, prevent form submission and show error message
    if (!isValid) {
        event.preventDefault(); // Stop form submission
        alert(errorMessage); // Display validation errors
    }
});