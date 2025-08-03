// This function runs once the entire HTML document has been loaded and parsed.
// This is best practice to ensure all elements are available for the script.
document.addEventListener('DOMContentLoaded', function() {

    // --- Theme Toggle Logic ---
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    /**
     * Sets the theme for the page and saves the preference to localStorage.
     * @param {string} mode - The theme mode to set ('dark' or 'light').
     */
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

    // Immediately-invoked function to set the initial theme on page load.
    (function initializeTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setTheme('dark');
        }
    })();

    // Add a click event listener to the theme toggle button.
    themeToggle.addEventListener('click', () => {
        const newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
        setTheme(newTheme);
    });

    // --- FAQ Accordion Logic ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Check if the clicked item is already open
            const isOpen = item.classList.contains('open');

            // Close all other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('open');
                }
            });

            // Toggle the clicked item
            if (!isOpen) {
                item.classList.add('open');
            } else {
                item.classList.remove('open');
            }
        });
    });

});
