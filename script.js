// ---------------- Register ----------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        localStorage.setItem("username", username);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        alert("Registration Successful!");

        window.location.href = "login.html";
    });
}

// ---------------- Login ----------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        const savedUsername = localStorage.getItem("username");
        const savedPassword = localStorage.getItem("password");

        if (username === savedUsername && password === savedPassword) {
            alert("Login Successful!");
            window.location.href = "index.html";
        } else {
            alert("Invalid Username or Password!");
        }
    });
}

// ---------------- Create Post ----------------
function addPost() {
    const postInput = document.getElementById("postInput");

    if (!postInput || postInput.value.trim() === "") {
        alert("Please enter a post.");
        return;
    }

    const posts = document.getElementById("posts");

    const post = document.createElement("div");
    post.className = "post";
    post.innerHTML = "<p>" + postInput.value + "</p>";

    posts.prepend(post);

    postInput.value = "";
}

// ---------------- Profile ----------------
window.onload = function () {

    const usernameElement = document.getElementById("username");

    if (usernameElement) {
        const username = localStorage.getItem("username");

        if (username) {
            usernameElement.textContent = username;
        }
    }

};

// ---------------- Edit Profile ----------------
function editProfile() {

    const newName = prompt("Enter your new username:");

    if (newName && newName.trim() !== "") {

        localStorage.setItem("username", newName);

        const usernameElement = document.getElementById("username");

        if (usernameElement) {
            usernameElement.textContent = newName;
        }

        alert("Profile Updated Successfully!");

    }

}