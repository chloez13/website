// chloezheng.io: the hero's one moment. The query types itself, then chloezheng.io climbs to the top result.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const query = document.querySelector('[data-type-text]');
  const stack = document.querySelector('.stack');
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const rank = () => {
    if (!stack) return;
    stack.classList.add('is-ranked');
    // renumber the positions to match the new order
    const me = stack.querySelector('.result--me .result__pos');
    const one = stack.querySelector('[data-slot="1"] .result__pos');
    const two = stack.querySelector('[data-slot="2"] .result__pos');
    if (me) me.textContent = '1';
    if (one) one.textContent = '2';
    if (two) two.textContent = '3';
  };

  if (!query || reduce) { rank(); return; }

  const full = query.dataset.typeText;
  query.textContent = '';
  let i = 0;
  const step = () => {
    i += 1;
    query.textContent = full.slice(0, i);
    if (i < full.length) {
      setTimeout(step, 38 + Math.random() * 40);
    } else {
      setTimeout(rank, 450);
    }
  };
  setTimeout(step, 500);
})();
