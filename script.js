// JavaScript for Module 9 - Learning GitHub Web Page

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Web page loaded successfully!');
    
    // Add interactive button functionality
    const button = document.getElementById('interactiveBtn');
    if (button) {
        button.addEventListener('click', function() {
            alert('Welcome to Module 9 - Learning GitHub! 🚀\n\nThis is a demo web page repository.');
        });
    }
    
    // Add current date display
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = today.toLocaleDateString('en-US', options);
    }
});
