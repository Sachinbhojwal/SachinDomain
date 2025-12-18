// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(event) {
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    if (!name || !email) {
        alert("Please fill in all the fields!");
        event.preventDefault();
    }
});
// script.js

// Initialize AOS library
AOS.init({
    duration: 1500, // Animation duration
    easing: 'ease-out-quart', // Easing function for smoother transitions
    once: true, // The animation happens only once
    offset: 150, // The animation triggers once element comes 150px inside the viewport
})

