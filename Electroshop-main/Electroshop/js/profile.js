 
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
        (function() {
            const saved = localStorage.getItem('theme');
            if (saved) setTheme(saved);
            else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
        })();
        themeToggle.addEventListener('click', () => {
            setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
        });

        // Profile Edit Logic
        const editBtn = document.getElementById('editProfileBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const profileDetails = document.getElementById('profileDetails');
        const profileEditForm = document.getElementById('profileEditForm');
        const profileName = document.getElementById('profileName');
        const profileEmail = document.getElementById('profileEmail');
        const detailName = document.getElementById('detailName');
        const detailEmail = document.getElementById('detailEmail');
        const detailPhone = document.getElementById('detailPhone');
        const detailAddress = document.getElementById('detailAddress');
        const editName = document.getElementById('editName');
        const editEmail = document.getElementById('editEmail');
        const editPhone = document.getElementById('editPhone');
        const editAddress = document.getElementById('editAddress');

        editBtn.onclick = function() {
            profileDetails.style.display = 'none';
            profileEditForm.style.display = 'flex';
        };
        profileEditForm.onsubmit = function(e) {
            e.preventDefault();
            // Update profile info
            profileName.textContent = editName.value;
            profileEmail.textContent = editEmail.value;
            detailName.textContent = editName.value;
            detailEmail.textContent = editEmail.value;
            detailPhone.textContent = editPhone.value;
            detailAddress.textContent = editAddress.value;
            profileEditForm.style.display = 'none';
            profileDetails.style.display = 'block';
            alert('Profile updated!');
        };
        logoutBtn.onclick = function() {
            alert('You have been logged out!');
            window.location.href = 'Authentication.html';
        };