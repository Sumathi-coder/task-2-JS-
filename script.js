function validateForm() {
    // Get values from input fields
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Check if fields are empty
    if (name === "" || email === "" || message === "") {
        alert("All fields are required");
        return false;
    }

    // Email format validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address");
        return false;
    }

    // Success message
    alert("Form submitted successfully!");
    return true;
}