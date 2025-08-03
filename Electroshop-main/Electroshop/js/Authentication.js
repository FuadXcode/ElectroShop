import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAGAHJitMXxCFDuG-n7_JBd892i--yHAuE",
  authDomain: "electroshop-65af2.firebaseapp.com",
  projectId: "electroshop-65af2",
  storageBucket: "electroshop-65af2.appspot.com",
  messagingSenderId: "1023571441507",
  appId: "1:1023571441507:web:3582adf4e4847f5ee04556"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener("DOMContentLoaded", function () {
  // --- Theme Toggle ---
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  function setTheme(mode) {
    if (mode === "dark") {
      body.classList.add("dark-mode");
      themeToggle.innerHTML = '<i class="fa fa-sun"></i>';
      localStorage.setItem("theme", "dark");
    } else {
      body.classList.remove("dark-mode");
      themeToggle.innerHTML = '<i class="fa fa-moon"></i>';
      localStorage.setItem("theme", "light");
    }
  }

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setTheme("dark");
  }

  themeToggle.addEventListener("click", () => {
    setTheme(body.classList.contains("dark-mode") ? "light" : "dark");
  });

  // --- Form Toggle ---
  const signInCard = document.getElementById("signInCard");
  const signUpCard = document.getElementById("signUpCard");
  const toSignUpLink = document.getElementById("toSignUp");
  const toSignInLink = document.getElementById("toSignIn");

  toSignUpLink.addEventListener("click", () => {
    signInCard.style.display = "none";
    signUpCard.style.display = "flex";
  });

  toSignInLink.addEventListener("click", () => {
    signUpCard.style.display = "none";
    signInCard.style.display = "flex";
  });

  // --- Toast Function ---
  function showToast(message, type = "success") {
    Toastify({
      text: message,
      duration: 4000,
      gravity: "top",
      position: "center",
      backgroundColor: type === "success" ? "#4caf50" : "#f44336",
      close: true,
    }).showToast();
  }

  // --- Save User to Local Storage ---
  function saveUserToLocalStorage(user) {
    const userData = {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
    };
    localStorage.setItem("electroshopUser", JSON.stringify(userData));
  }

  // --- Sign In Logic ---
  const signInForm = document.getElementById("signInForm");
  signInForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("signin-email").value;
    const password = document.getElementById("signin-password").value;

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        saveUserToLocalStorage(user);
        showToast("Signed in successfully!");
        window.location.href = "profile.html";
      })
      .catch((error) => {
        showToast(error.message, "error");
      });
  });

  // --- Sign Up Logic ---
  const signUpForm = document.getElementById("signUpForm");
  signUpForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("signup-name").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirm = document.getElementById("signup-confirm").value;

    if (password !== confirm) {
      showToast("Passwords do not match", "error");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        return updateProfile(userCredential.user, {
          displayName: name,
        }).then(() => {
          console.log("Display name set to:", userCredential.user.displayName);
          return userCredential.user;
        });
      })
      .then((user) => {
        saveUserToLocalStorage(user);
        showToast("Account created successfully!");
        signUpCard.style.display = "none";
        signInCard.style.display = "flex";
      })
      .catch((error) => {
        showToast(error.message, "error");
      });
  });
});
