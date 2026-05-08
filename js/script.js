// Smooth scrolling for navigation links (if on same page)
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Booking form submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const formData = new FormData(this);
        let message = 'Booking Details:\n';
        for (let [key, value] of formData.entries()) {
            message += `${key}: ${value}\n`;
        }
        alert(message + '\n(This is a demo - no backend implemented)');
        this.reset();
    });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const formData = new FormData(this);
        let message = 'Contact Message:\n';
        for (let [key, value] of formData.entries()) {
            message += `${key}: ${value}\n`;
        }
        alert('Thank you for your message! We\'ll get back to you soon.\n\n' + message + '\n(This is a demo - no backend implemented)');
        this.reset();
    });
}