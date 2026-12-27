// The groups in the side menu. Clicking a title opens that group and closes the others. The look is in ui-fixes.css.
(() => {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;
  sidebar.addEventListener('click', event => {
    const title = event.target.closest('.nav-group > .nav-label');
    if (!title) return;
    const group = title.parentElement, open = !group.classList.contains('open'), before = title.getBoundingClientRect().top;
    for (const other of title.closest('nav').querySelectorAll('.nav-group')) {
      const show = open && other === group;
      other.classList.toggle('open', show);
      other.querySelector('.nav-label').setAttribute('aria-expanded', String(show));
    }
    // Closing a group higher up moves everything, so keep the title under the pointer and show the whole group.
    sidebar.scrollTop += title.getBoundingClientRect().top - before;
    if (open) group.scrollIntoView({ block: 'nearest' });
  });
})();
