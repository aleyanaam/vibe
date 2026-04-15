// Select all buttons with a data-mood attribute
const moodButtons = document.querySelectorAll('[data-mood]');

// Add a CSS transition for smooth mood changes
document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';

// Function to provide visual feedback on button click
function animateButton(button) {
    button.classList.add('active');
    setTimeout(() => {
        button.classList.remove('active');
    }, 300);
}

// Function to switch moods
function switchMood(event) {
    const selectedMood = event.target.getAttribute('data-mood');

    // Remove existing classes
    document.body.className = '';

    // Add new mood class
    document.body.classList.add(selectedMood);

    // Animate button
    animateButton(event.target);
}

// Add click event listeners to each mood button
moodButtons.forEach(button => {
    button.addEventListener('click', switchMood);
});