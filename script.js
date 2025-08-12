// Scroll to sign-up section when CTA button or plan button is clicked
const ctaBtn = document.getElementById('cta-btn');
ctaBtn.addEventListener('click', () => {
    document.getElementById('signup').scrollIntoView({ behavior: 'smooth' });
});
 
// Plan buttons scroll to signup
const planBtns = document.querySelectorAll('.select-plan');
planBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('signup').scrollIntoView({ behavior: 'smooth' });
    });
});
 
// FAQ toggle
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(q => {
    q.addEventListener('click', function() {
        const item = this.parentElement;
        item.classList.toggle('open');
    });
});
 
// Simple form handler
const signupForm = document.getElementById('signup-form');
const signupMessage = document.getElementById('signup-message');
signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    signupMessage.textContent = `Thank you, ${email}! You'll be notified soon.`;
    this.reset();
});
 
// Active nav highlight on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
 
// Add .active style in CSS for nav highlight