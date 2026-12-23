const search = document.getElementById('search');
const cards = [...document.querySelectorAll('.restaurant-card')];
function filterCards(){
  const q = search.value.trim().toLowerCase();
  cards.forEach(card => card.hidden = !card.dataset.search.includes(q));
}
document.getElementById('searchBtn').addEventListener('click', filterCards);
search.addEventListener('keydown', e => { if(e.key === 'Enter') filterCards(); });
document.querySelectorAll('.order').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.dataset.item || 'an order';
    alert(`Thank you for your interest in ${item}. During this pilot, please call 0930320930 to order.`);
  });
});
