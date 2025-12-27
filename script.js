// script.js

document.addEventListener('DOMContentLoaded', function() {

  // Home page login button
  const loginBtn = document.getElementById('loginBtn');

  if (loginBtn) {
    loginBtn.addEventListener('click', function() {
      window.location.href = 'login.html';
    });
  }

  // Login form handling
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      // Demo credentials
      if (username === 'sathwik' && password === '2007') {
        // Store login state (simple localStorage for demo)
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', 'Sathwik');
        window.location.href = 'dashboard.html';
      } else {
        alert('Invalid credentials! Use demo: sathwik / 2007');
      }
    });
  }

  // Dashboard functionality
  const logoutBtn = document.getElementById('logoutBtn');

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('username');
      window.location.href = 'index.html';
    });

    // Check login state
    if (!localStorage.getItem('isLoggedIn')) {
      window.location.href = 'login.html';
    }

    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const targetTab = this.getAttribute('data-tab');

        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // Update active tab content
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(targetTab).classList.add('active');
      });
    });

    // Interactive lesson buttons
    const lessonBtns = document.querySelectorAll('.start-lesson-btn');

    lessonBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        this.textContent = 'Started!';
        this.style.background = '#48bb78';
      });
    });

    // Admin buttons
    const adminBtns = document.querySelectorAll('.admin-btn');

    adminBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        alert('Admin functionality - Content management panel would open here');
      });
    });

    // Download buttons
    const downloadBtns = document.querySelectorAll('.download-btn');

    downloadBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Downloading resource... (Demo)');
      });
    });
  }

});
