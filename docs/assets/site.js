const menuButton = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-navigation]');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelectorAll('details[open]').forEach(el => el.removeAttribute('open'));
    if (menuButton?.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
      menuButton.focus();
    }
  }
});
document.addEventListener('click', event => {
  document.querySelectorAll('.work-menu[open]').forEach(el => {
    if (!el.contains(event.target)) el.removeAttribute('open');
  });
});
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const workCards = [...document.querySelectorAll('[data-category]')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  const filter = button.dataset.filter;
  workCards.forEach(card => card.hidden = filter !== 'all' && card.dataset.category !== filter);
  const visible = workCards.filter(card => !card.hidden).length;
  const status = document.querySelector('[data-filter-status]');
  if (status) status.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
}));
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
document.querySelectorAll('[data-video-id]').forEach(button => {
  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.videoId)}?autoplay=1&rel=0`;
    iframe.title = button.getAttribute('aria-label').replace('Play ', '');
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    button.replaceWith(iframe);
  });
});
