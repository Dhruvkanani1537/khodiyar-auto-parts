const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
document.getElementById('year').textContent = new Date().getFullYear();

// Use a real photo from images/photos when one exists; otherwise keep the illustration.
document.querySelectorAll('.card img, .hero img').forEach(img => {
  const name = img.getAttribute('src').split('/').pop().replace('.svg', '');
  const photo = new Image();
  photo.onload = () => { img.src = photo.src; img.alt = img.alt.replace(' illustration', ''); };
  photo.src = `images/photos/${name}.jpg`;
});
