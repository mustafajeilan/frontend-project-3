// DOM Elements
const startScreen = document.querySelector('.start-screen');
const ratingScreen = document.querySelector('.rating-screen');
const ratingButtons = document.querySelectorAll('.rating-button');
const submitButton = document.querySelector('.submit-btn');
const selectedScore = document.querySelector('.start-score');
const totalScore = document.querySelector('.total-score');

let selectedRating = 0;

ratingButtons.forEach((button) => {``
  button.addEventListener('click', () => {
    selectedRating = Number(button.textContent);

    ratingButtons.forEach((ratingButton) => {
      ratingButton.classList.remove('selected');
    });

    button.classList.add('selected');
    selectedScore.textContent = selectedRating;
    totalScore.textContent = '5';
  });
});

submitButton.addEventListener('click', () => {
  if (selectedRating === 0) {
    return;
  }

  startScreen.style.display = 'none';
  ratingScreen.style.display = 'flex';
});