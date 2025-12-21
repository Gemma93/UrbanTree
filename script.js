document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.menu__hamburguesa');
    const enlaces = document.querySelector('.menu__enlaces');

    if (hamburger && enlaces) {
        hamburger.addEventListener('click', () => {
            enlaces.classList.toggle('active');
        });
    }
});
