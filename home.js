document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.stat-card h3.fw-bold');

  const animateCounter = (el) => {
    const original = el.dataset.target || el.textContent.trim();
    el.dataset.target = original;
    const isRating = original.includes('/10');
    const hasPlus = original.includes('+');
    const target = parseFloat(original.replace('+', '').replace('/10', ''));
    if (Number.isNaN(target)) return;

    let count = 0;
    const step = target / 120;

    const tick = () => {
      count += step;
      if (count < target) {
        if (isRating) el.textContent = `${count.toFixed(1)}/10`;
        else if (hasPlus) el.textContent = `${Math.ceil(count)}+`;
        else el.textContent = String(Math.ceil(count));
        setTimeout(tick, 12);
      } else {
        el.textContent = original;
      }
    };
    tick();
  };

  const statsRow = document.querySelector('.stats-row');
  if (statsRow) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach(animateCounter);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    observer.observe(statsRow);
  }

  const newsSearch = document.getElementById('newsSearch');
  const newsCards = Array.from(document.querySelectorAll('[data-news-item]'));

  if (newsSearch && newsCards.length) {
    newsSearch.addEventListener('input', () => {
      const q = newsSearch.value.trim().toLowerCase();
      let visible = 0;

      newsCards.forEach((col) => {
        const title = col.querySelector('h5')?.textContent.toLowerCase() ?? '';
        const text = col.querySelector('.text-muted')?.textContent.toLowerCase() ?? '';
        const match = !q || title.includes(q) || text.includes(q);
        col.classList.toggle('d-none', !match);
        if (match) visible += 1;
      });

      const empty = document.getElementById('newsEmpty');
      if (empty) empty.classList.toggle('d-none', visible > 0);
    });
  }
});
