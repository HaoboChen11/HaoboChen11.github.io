const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});

const destinations = Array.from(navigation.querySelectorAll('a[href^="#"]'), link => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
let activeLink;

function updateCurrentSection() {
  const page = document.documentElement;
  const anchorLine = parseFloat(getComputedStyle(page).scrollPaddingTop) + 1;
  let current;
  for (const { link, section } of destinations) {
    if (section.getBoundingClientRect().top > anchorLine) break;
    current = link;
  }
  if (window.scrollY + window.innerHeight >= page.scrollHeight - 1) {
    current = destinations[destinations.length - 1].link;
  }
  if (current === activeLink) return;
  activeLink?.removeAttribute('aria-current');
  current?.setAttribute('aria-current', 'location');
  activeLink = current;
}

window.addEventListener('scroll', updateCurrentSection, { passive: true });
window.addEventListener('resize', updateCurrentSection);
window.addEventListener('load', updateCurrentSection);
updateCurrentSection();
