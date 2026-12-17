(() => {
  const lang = document.querySelector('.lang');
  const menu = document.querySelector('.mobile');
  const compact = document.querySelector('.compact');
  const sections = Array.from(document.querySelectorAll('article section'));
  const links = document.querySelectorAll('.toc nav a');
  if (!sections.length) return;
  let pending = false;
  function update() {
    pending = false;
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 105) active = section;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) active = sections[sections.length - 1];
    for (const link of links) {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    // Preserve only known section names when switching language.
    lang.hash = scrollY < 80 ? '' : active.id;
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.matches('article details')) target.open = true;
    schedule();
  }
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false;
    const link = event.target.closest('.compact a');
    if (link) compact.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') for (const item of [menu, compact]) {
      if (item.open) { item.open = false; item.querySelector('summary').focus(); }
    }
  });
  addEventListener('hashchange', reveal);
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  document.addEventListener('toggle', schedule, true);
  reveal();
})();
