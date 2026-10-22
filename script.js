const buttons = document.querySelectorAll('nav.links button');
  const pages = document.querySelectorAll('section.page');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-page');
      pages.forEach(p => p.classList.toggle('active', p.id === target));
      buttons.forEach(b => b.classList.toggle('active', b === btn));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
