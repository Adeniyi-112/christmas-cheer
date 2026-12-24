
// Robust arcade navigation: works with taps on the card, icon or text.
(() => {
  const activateGame = (tile) => {
    const key = tile && tile.getAttribute('data-game');
    if (!key) return;
    const panel = document.getElementById('game-' + key);
    if (!panel) return;
    document.querySelectorAll('.game-tile[data-game]').forEach(item => {
      const active = item === tile;
      item.classList.toggle('selected', active);
      item.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('.arcade-game').forEach(game => {
      game.classList.toggle('active', game === panel);
    });
    panel.scrollIntoView({behavior:'smooth',block:'start'});
  };
  document.addEventListener('click', event => {
    const tile = event.target.closest('.game-tile[data-game]');
    if (tile) {
      event.preventDefault();
      activateGame(tile);
    }
  });
  document.querySelectorAll('.game-tile[data-game]').forEach(tile => {
    tile.setAttribute('type','button');
    tile.setAttribute('aria-pressed',tile.classList.contains('selected')?'true':'false');
  });
  const initial = document.querySelector('.game-tile.selected[data-game]') || document.querySelector('.game-tile[data-game]');
  if (initial) activateGame(initial);
})();
