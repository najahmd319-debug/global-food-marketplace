

document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('search');
  const searchBtn = document.getElementById('searchBtn');
  const cards = [...document.querySelectorAll('.restaurant-card')];
  const chips = document.querySelectorAll('.chips span');

  // Create search result message
  let status = document.getElementById('searchStatus');

  if (!status && search) {
    status = document.createElement('p');
    status.id = 'searchStatus';
    status.className = 'search-status';

    const searchBox = document.querySelector('.search');
    if (searchBox) {
      searchBox.insertAdjacentElement('afterend', status);
    }
  }

  // Search restaurants and food
  function filterCards() {
    if (!search) return;

    const query = search.value.trim().toLowerCase();
    let count = 0;

    cards.forEach(card => {
      const keywords = (
        (card.dataset.search || '') + ' ' +
        card.textContent
      ).toLowerCase();

      const matches = query === '' || keywords.includes(query);

      card.hidden = !matches;

      if (matches) count++;
    });

    if (status) {
      if (query === '') {
        status.textContent = '';
      } else if (count === 0) {
        status.textContent = 'No restaurants found. Try another search.';
      } else {
        status.textContent = count + ' result(s) found.';
      }
    }
  }

  // Search button
  if (searchBtn) {
    searchBtn.addEventListener('click', filterCards);
  }

  // Search while typing
  if (search) {
    search.addEventListener('input', filterCards);

    search.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        filterCards();
      }
    });
  }

  // Food category buttons
  chips.forEach(chip => {
    chip.style.cursor = 'pointer';
    chip.setAttribute('role', 'button');
    chip.setAttribute('tabindex', '0');

    function selectCategory() {
      if (!search) return;

      const category = chip.textContent
        .replace(/[^\w\s]/g, '')
        .trim();

      search.value = category;
      filterCards();

      document.getElementById('restaurants')
        ?.scrollIntoView({ behavior: 'smooth' });
    }

    chip.addEventListener('click', selectCategory);

    chip.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectCategory();
      }
    });
  });

  // Order and Details buttons
  document.querySelectorAll('.order').forEach(button => {
    button.addEventListener('click', () => {
      window.location.href = 'tel:0930320930';
    });
  });

  // Navigation links
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
