const ratingForm = document.getElementById('ratingForm');
const formMessage = document.getElementById('formMessage');
const hintPopup = document.getElementById('hintPopup');
let popupTimer = null;

function showHint() {
  hintPopup.classList.add('visible');
}

function hideHint() {
  hintPopup.classList.remove('visible');
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.btn');
  button.addEventListener('mouseenter', () => {
    clearTimeout(popupTimer);
    popupTimer = setTimeout(showHint, 150);
  });
  button.addEventListener('mouseleave', () => {
    clearTimeout(popupTimer);
    hideHint();
  });
});

ratingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const favoriteSpot = document.getElementById('favoriteSpot').value.trim();
  const foodScore = document.getElementById('foodScore').value;

  if (!favoriteSpot || foodScore < 1 || foodScore > 5) {
    formMessage.textContent = '请填写正确的景点和评分（1-5）。';
    return;
  }

  formMessage.textContent = `感谢你的评分！你最喜欢的景点是：${favoriteSpot}，厦门美食评分：${foodScore}。`;
});
