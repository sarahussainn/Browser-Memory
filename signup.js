document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirm-password").value.trim();
    const profilePic = document.getElementById("profile-pic");



// Check if passwords match
if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
}

// Handle profile picture upload
const file = profilePic.files[0];
if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
        const profilePicBase64 = reader.result;
        const userData = {
            name,
            email,
            password,
            profilePic: profilePicBase64,
        };
        localStorage.setItem("user", JSON.stringify(userData));
        window.location.href = "profile.html";
    };
    reader.readAsDataURL(file);
} else {
    const userData = {
        name,
        email,
        password,
        profilePic: null,
    };
    window.location.href = "profile.html";
}
});


/*
Signup Page Script – Explanation

This script handles user registration on the client side using JavaScript and localStorage.

1. It waits for the form to be submitted and intercepts the default behavior using `preventDefault()` to avoid page reload.
2. It collects and trims user input values:
   - Name
   - Email
   - Password
   - Confirm Password
   - Profile Picture (optional)

3. It checks if the password and confirm password fields match.
   - If they don't, it alerts the user and stops the process.

4. It handles profile picture upload:
   - If a file is selected, it uses `FileReader` to convert the image into a Base64 string.
   - This Base64 string is stored as part of the user data.

5. It creates a `userData` object containing:
   - Name
   - Email
   - Password
   - Profile Picture (Base64 string or `null`)

6. It stores the `userData` object in the browser's `localStorage` as a JSON string.
   - This allows the login page to retrieve and validate credentials later.

7. After successful signup, the user is redirected to the `profile.html` page.


*/
