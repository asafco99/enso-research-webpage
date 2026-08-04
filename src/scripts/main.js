const accordion = document.querySelector('.how-it-works__accordion');

if (accordion) {
  const cards = accordion.querySelectorAll('.how-it-works__card');

  accordion.addEventListener('click', (event) => {
    const card = event.target.closest('.how-it-works__card');
    if (!card || card.classList.contains('is-active')) return;

    cards.forEach((c) => {
      const active = c === card;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-expanded', String(active));
    });
  });
}
