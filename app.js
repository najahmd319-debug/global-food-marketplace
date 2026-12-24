
document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('search');
  const searchBtn = document.getElementById('searchBtn');
  const searchStatus = document.getElementById('searchStatus');
  const cards = [...document.querySelectorAll('.restaurant-card')];

  function filterCards() {
    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {
      const keywords = (card.dataset.search || '').toLowerCase();
      const matches = keywords.includes(query);

      card.hidden = !matches;

      if (matches) {
        visibleCount++;
      }
    });

    if (searchStatus) {
      if (query === '') {
        searchStatus.textContent = '';
      } else if (visibleCount === 0) {
        searchStatus.textContent =
          'No restaurants found. Please try another search.';
      } else {
        searchStatus.textContent =
          `${visibleCount} result(s) found.`;
      }
    }
  }

  if (search && searchBtn) {
    searchBtn.addEventListener('click', filterCards);
    search.addEventListener('input', filterCards);

    search.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        filterCards();
      }
    });
  }
});
