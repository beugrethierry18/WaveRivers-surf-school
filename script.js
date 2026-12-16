// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. "Book your lesson" button interactivity
    const bookBtn = document.getElementById('bookLessonBtn');

    if (bookBtn) {
        bookBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent instant jump
            
            // Show interactive confirmation alert
            alert("🏄‍♂️ Hang Loose! Thanks for your interest in WaveRiders. Our squirrel lessons book fast—get your board ready!");
            
            // Smooth scroll to courses or about section
            const coursesSection = document.querySelector('#courses') || document.querySelector('#about');
            if (coursesSection) {
                coursesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // 2. Mobile burger menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('nav-active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('nav-active');
            });
        });
    }
});
