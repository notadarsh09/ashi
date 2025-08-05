document.addEventListener('DOMContentLoaded', () => {
    const revealButton = document.getElementById('revealButton');
    const specialMessageDiv = document.getElementById('specialMessage');


   
    revealButton.addEventListener('click', () => {
        specialMessageDiv.classList.remove('hidden');
        revealButton.style.display = 'none'; // Hide the button after click
    });
});

