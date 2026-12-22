// Filter the full list in place so reading position and article links stay intact.
(() => {
  const nav = document.getElementById('categoryList');
  if (!nav) return;
  const rows = [...document.querySelectorAll('#articleList article')];
  const buttons = [...nav.querySelectorAll('button')];
  const empty = document.getElementById('emptyFilter');
  function select(category) {
    const active = buttons.some(button => button.value === category) ? category : '';
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.value === active));
    for (const row of rows) row.hidden = !!active && !row.dataset.categories.split(' ').includes(active);
    empty.hidden = !active || rows.some(row => !row.hidden);
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      if (button.value) url.searchParams.set('category', button.value);
      else url.searchParams.delete('category');
      history.replaceState(null, '', url);
      select(button.value);
    });
  }
  select(new URLSearchParams(location.search).get('category') || '');
})();
