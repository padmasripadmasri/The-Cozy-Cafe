
// Welcome message
console.log("Welcome to The Cozy Cafe!");

// Smooth navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        console.log("Navigating to " + this.textContent);
    });
});

// Menu card interaction
document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('click', function() {
        const item = this.querySelector('h3').textContent;
        alert("You selected: " + item);
    });
});
