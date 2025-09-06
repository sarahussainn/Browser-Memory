document.addEventListener('DOMContentLoaded', function(e) {
    const loginform = document.querySelector('form');
    loginform.addEventListener('submit', function(e) {
        e.preventDefault();
        // is getting the input tg with type email
       const emailInput = document.querySelector('input[type="email"]').value.trim();
    //    is getting the input tag with type password
       const passwordInput = document.querySelector('input[type="password"]').value.trim();
    //    It grabs the saved user info from the browser and turns it into a usable object so you can check login details.
         const storedUser = JSON.parse(localStorage.getItem('user'));
         if (!storedUser) {
             alert("No user found");
             return;
         }
         if (emailInput === storedUser.email && passwordInput === storedUser.password) {
             alert("Login successful!");
             window.location.href = "profile.html"; // takes to profile page
         } else {
             alert("Invalid email or password");
         }
    });
});
/*
This script handles the login functionality for a web page.

1. It waits for the HTML document to fully load before executing any logic.
2. Once loaded, it selects the login form and listens for the 'submit' event.
3. When the form is submitted:
   - It prevents the default form submission behavior to handle login via JavaScript.
   - It retrieves and trims the values entered in the email and password input fields.
   - It accesses the stored user data from the browser's localStorage and parses it into a usable object.
4. The script then checks:
   - If no user data is found, it alerts the user and stops the process.
   - If the entered email and password match the stored credentials, it alerts success and redirects to the profile page.
   - If the credentials don't match, it alerts the user about invalid login details.

*/
