const mobileLinks = mobileNav.querySelectorAll('a');
const recBook = document.getElementById("rec-book");
const btnHero = document.getElementById("btn-hero");

function toggleMenu() {
    document.getElementById('mobileNav').classList.toggle('active');
}

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });
});

btnHero.addEventListener('click', () => {
  recBook.scrollIntoView({ behavior: 'smooth' });
});

