// Theme toggle logic
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
function setTheme(mode) {
    if (mode === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fa fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fa fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    }
}
// On load, set theme from localStorage or system preference
(function() {
    const saved = localStorage.getItem('theme');
    if (saved) setTheme(saved);
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
})();
themeToggle.addEventListener('click', () => {
    setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
});