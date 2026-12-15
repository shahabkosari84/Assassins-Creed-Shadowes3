const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

// Theme switcher: remembers the visitor's choice.
const root = document.documentElement;
const themeToggle = $('#themeToggle');
const savedTheme = localStorage.getItem('shadows-theme');
const prefersLight = matchMedia('(prefers-color-scheme: light)').matches;
function applyTheme(theme){
  root.dataset.theme = theme;
  const light = theme === 'light';
  themeToggle.querySelector('.theme-icon').textContent = light ? '☾' : '☀';
  themeToggle.querySelector('.theme-label').textContent = light ? 'حالت تاریک' : 'حالت روشن';
  themeToggle.setAttribute('aria-label', light ? 'فعال‌کردن حالت تاریک' : 'فعال‌کردن حالت روشن');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#eeeaf7' : '#19172a');
}
applyTheme(savedTheme || (prefersLight ? 'light' : 'dark'));
themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('shadows-theme', next);
});

const progress = $('#progress');
const toTop = $('#toTop');
function updateScrollUI(){
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? (scrollY/max)*100 : 0}%`;
  toTop.classList.toggle('show', scrollY > 500);
}
addEventListener('scroll', updateScrollUI, {passive:true});
updateScrollUI();

const menuToggle = $('#menuToggle');
const nav = $('#nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, {threshold:.12});
  $$('.reveal, .chapter').forEach(el => observer.observe(el));
} else $$('.reveal, .chapter').forEach(el => el.classList.add('visible'));

const spoilerBtn = $('#spoilerBtn');
const spoilerExtra = $('#spoilerExtra');
spoilerBtn.addEventListener('click', () => {
  const willShow = spoilerExtra.hidden;
  spoilerExtra.hidden = !willShow;
  spoilerBtn.innerHTML = willShow ? 'بستن بخش تکمیلی <b>－</b>' : 'نمایش روایت کامل‌تر <b>＋</b>';
  if(willShow) spoilerExtra.scrollIntoView({behavior:'smooth', block:'center'});
});

const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
function closeLightbox(){ lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); lightboxImage.src=''; }
$$('.gallery-item').forEach(item => item.addEventListener('click', () => {
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector('img').alt;
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
}));
$('#lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });
toTop.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const heroBg = $('.hero-bg');
  addEventListener('scroll', () => { if(scrollY < innerHeight) heroBg.style.backgroundPosition = `center ${34 + scrollY*.025}%`; }, {passive:true});
}
