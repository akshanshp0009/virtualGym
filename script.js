// Registration form validation
function registerUser() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("registerEmail").value;
    let password = document.getElementById("registerPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let message = document.getElementById("registerMessage");

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match.";
        return false;
    }

    // Demo only: save account details in this browser
    localStorage.setItem("gymName", name);
    localStorage.setItem("gymEmail", email);
    localStorage.setItem("gymPassword", password);

    message.style.color = "green";
    message.textContent = "Registration successful! You can now log in.";
    return false;
}

// Login form validation
function loginUser() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let savedEmail = localStorage.getItem("gymEmail");
    let savedPassword = localStorage.getItem("gymPassword");
    let message = document.getElementById("loginMessage");

    if (email === savedEmail && password === savedPassword && savedEmail !== null) {
        message.style.color = "green";
        message.textContent = "Login successful! Welcome to Virtual Gym.";
    } else {
        message.style.color = "red";
        message.textContent = "Incorrect email or password. Please register first.";
    }

    return false;
}