
const carousel = document.querySelector('.carousel');
const items = document.querySelectorAll('.carousel-slide');
const volgende = document.getElementById('volgende');
const vorige = document.getElementById('vorige');

let index = 0;

function updatecarousel() {
    carousel.style.transform = `translateX(-${index * 100}%)`;
}

volgende.addEventListener('click', () => {
    index = (index + 1) % (items.length /2);
    updatecarousel();
});

vorige.addEventListener('click', () => {
    index = (index - 1 + items.length) % (items.length/2);
    updatecarousel();
});