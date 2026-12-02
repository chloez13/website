// chloezheng.io: the hero's one moment. The query types itself, then chloezheng.io climbs to the first result.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const query = document.querySelector('[data-type-text]');
  const serp = document.querySelector('.serp');
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const rank = () => {
    if (!serp) return;
    serp.classList.add('is-ranked');
    const set = (sel, n) => { const el = serp.querySelector(sel); if (el) el.textContent = n; };
    set('.serp__row--me .serp__pos', '1');
    set('[data-slot="1"] .serp__pos', '2');
    set('[data-slot="2"] .serp__pos', '3');
  };

  if (!query || reduce) { rank(); return; }

  const full = query.dataset.typeText;
  query.textContent = '';
  let i = 0;
  const step = () => {
    i += 1;
    query.textContent = full.slice(0, i);
    if (i < full.length) setTimeout(step, 70 + Math.random() * 60);
    else setTimeout(rank, 600);
  };
  setTimeout(step, 700);
})();
