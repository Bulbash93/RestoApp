const popup = document.querySelector('.popup__window');

function hidePopup() {
    popup.style.display = 'none';
}

const closeButton = document.querySelector('.closePoput');
closeButton.addEventListener('click', hidePopup);