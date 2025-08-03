/**
 * Theme toggle logic for Electroshop
 */
document.addEventListener("DOMContentLoaded", function () {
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

  // On load, set theme from localStorage or system preference
  const saved = localStorage.getItem("theme");
  if (saved) {
    setTheme(saved);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setTheme("dark");
  } else {
    setTheme("light");
  }

  themeToggle.addEventListener("click", function () {
    setTheme(body.classList.contains("dark-mode") ? "light" : "dark");
  });

  const authLinks = document.querySelectorAll(".auth-link");
  const user = localStorage.getItem("electroshopUser");

  if (user) {
    authLinks.forEach((link) => {
      link.classList.add("active-1");
    });
  }

  const name = document.querySelectorAll(".name");
  const email = document.querySelectorAll(".email");

  name.forEach((el) => {
    el.textContent = user ? JSON.parse(user).name : "Guest";
    console.log(el.textContent);
  });
  email.forEach((el) => {
    el.textContent = user ? JSON.parse(user).email : "Guest";
    console.log(el.textContent);
  });

  const logoutBtn = document.getElementById("logoutBtn");

  const logout = () => {
    localStorage.removeItem("electroshopUser");
    authLinks.forEach((link) => {
      link.classList.remove("active-1");
    });
    name.forEach((el) => {
      el.textContent = "Guest";
    });
    email.forEach((el) => {
      el.textContent = "Guest";
    });
    showToast("Logged out successfully", "success");
  };
  logoutBtn.addEventListener("click", logout);
});
