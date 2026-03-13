// Smooth Scroll for "Browse Categories" Button
document.querySelector('.btn').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#categories-grid').scrollIntoView({
        behavior: 'smooth'
    });
});

// Hover Animation for Cards
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// Hover Effect for Hero Section Button
const heroButton = document.querySelector('.hero .btn');
heroButton.addEventListener('mouseenter', () => {
    heroButton.style.boxShadow = '0 0 15px rgba(249, 115, 22, 0.7)';
});
heroButton.addEventListener('mouseleave', () => {
    heroButton.style.boxShadow = 'none';
});




document.addEventListener("DOMContentLoaded", function() {
    const categoryCards = document.querySelectorAll(".category-card");

    categoryCards.forEach(card => {
        card.addEventListener("click", function() {
            const category = this.querySelector("h3").innerText.toLowerCase().replace(/\s+/g, "-");
            window.location.href = `${category}.html`;
        });
    });
});
