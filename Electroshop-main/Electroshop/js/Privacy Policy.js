// This function runs once the entire HTML document has been loaded and parsed.
// This is best practice to ensure all elements are available for the script.
document.addEventListener('DOMContentLoaded', function() {

    // --- Theme Toggle Logic ---

    // Get references to the theme toggle button and the body element.
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    /**
     * Sets the theme for the page and saves the preference to localStorage.
     * @param {string} mode - The theme mode to set ('dark' or 'light').
     */
    function setTheme(mode) {
        if (mode === 'dark') {
            // Add 'dark-mode' class to the body
            body.classList.add('dark-mode');
            // Change the button icon to a sun
            themeToggle.innerHTML = '<i class="fa fa-sun"></i>';
            // Save the user's preference
            localStorage.setItem('theme', 'dark');
        } else {
            // Remove 'dark-mode' class from the body
            body.classList.remove('dark-mode');
            // Change the button icon to a moon
            themeToggle.innerHTML = '<i class="fa fa-moon"></i>';
            // Save the user's preference
            localStorage.setItem('theme', 'light');
        }
    }

    // Immediately-invoked function to set the initial theme on page load.
    (function initializeTheme() {
        // Check if a theme is saved in localStorage.
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
        } 
        // Otherwise, check if the user's OS prefers a dark color scheme.
        else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setTheme('dark');
        }
    })();

    // Add a click event listener to the theme toggle button.
    themeToggle.addEventListener('click', () => {
        // Toggle the theme based on whether the body currently has the 'dark-mode' class.
        const newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
        setTheme(newTheme);
    });

});
