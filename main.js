// Menu mobile
const header = document.querySelector('header');
const burger = document.querySelector('.burger');
burger.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', e => {
  if (a.classList.contains('dd-t') && window.matchMedia('(max-width: 820px)').matches) {
    e.preventDefault();
    const li = a.parentElement, open = !li.classList.contains('open');
    document.querySelectorAll('.menu .dd.open').forEach(x => x.classList.remove('open'));
    li.classList.toggle('open', open);
    return;
  }
  header.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));
// Bordo header allo scroll
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
// Animazioni di comparsa
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}
document.getElementById('y').textContent = new Date().getFullYear();
