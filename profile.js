window.onload = function () {
  //  Get saved user data from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));

  //  Grab the elements to update
  const usernameSpan = document.querySelector(".username");
  const profileImg = document.querySelector(".profile-thumb");

  //  If no user is saved, show default name and image
  if (!storedUser) {
    usernameSpan.textContent = "guest";
    profileImg.src = "default.jpg";
    return;
  }

  // 🌸 Update with real user info
  usernameSpan.textContent = storedUser.name || "Welcome ";
  profileImg.src = storedUser.profilePic || "profile.jpg";
};
/*
Profile Page Script – Explanation

This script runs automatically when the profile page loads. Its purpose is to personalize the page using user data saved in the browser's localStorage.

1. It waits for the window to fully load before executing any logic.
2. It retrieves the saved user data from localStorage and parses it from a JSON string into a usable JavaScript object.
3. It selects two key elements on the page:
   - `.username`: where the user's name will be displayed.
   - `.profile-thumb`: where the user's profile picture will be shown.

4. If no user data is found:
   - It sets the username to "guest".
   - It displays a default profile image (`default.jpg`).

5. If user data is found:
   - It updates the username with the saved name, or shows a friendly fallback ("Welcome ").
   - It sets the profile image using the saved Base64 string, or falls back to a generic image (`profile.jpg`).

This script helps create a personalized experience for users after they log in or sign up.


*/
