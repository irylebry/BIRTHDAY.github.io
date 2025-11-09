document.addEventListener('DOMContentLoaded', () => {
const topDiv = document.getElementById('top');
const bottom = document.getElementById('bottom');

topDiv.addEventListener('click', (event) => {
    topDiv.style.opacity = '0';
    topDiv.style.transform = 'translateX(-300px) rotate(-90deg)';

    bottom.style.opacity = '0';
    bottom.style.transform = 'translateY(300px)';
});
});

console.log('IT WORKS! ONE');