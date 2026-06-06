document.addEventListener('DOMContentLoaded', () => {
  const skillBlock = document.querySelector('.skill-block');
  if (skillBlock) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.progress-bar').forEach((bar) => {
          const match = bar.getAttribute('style')?.match(/(\d+)%/);
          const w = match?.[1] ?? '0';
          bar.style.width = '0%';
          setTimeout(() => {
            bar.style.width = `${w}%`;
            bar.style.transition = 'width 1.2s ease-out';
          }, 100);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    observer.observe(skillBlock);
  }

  const newsSearch = document.getElementById('newsSearch');
  const newsSort = document.getElementById('newsSort');
  const newsGrid = document.getElementById('newsGrid');

  if (!newsGrid) return;

  const getCards = () => Array.from(newsGrid.querySelectorAll('[data-news-item]'));

  const filterAndSort = () => {
    const q = newsSearch?.value.trim().toLowerCase() ?? '';
    const sortMode = newsSort?.value ?? 'newest';
    let cards = getCards();

    cards.forEach((col) => {
      const title = col.querySelector('h5')?.textContent.toLowerCase() ?? '';
      const text = col.querySelector('.text-muted')?.textContent.toLowerCase() ?? '';
      const match = !q || title.includes(q) || text.includes(q);
      col.classList.toggle('d-none', !match);
    });

    const visible = cards.filter((c) => !c.classList.contains('d-none'));

    if (sortMode === 'az' || sortMode === 'za') {
      visible.sort((a, b) => {
        const ta = a.querySelector('h5')?.textContent ?? '';
        const tb = b.querySelector('h5')?.textContent ?? '';
        return sortMode === 'az' ? ta.localeCompare(tb) : tb.localeCompare(ta);
      });
    } else if (sortMode === 'newest' || sortMode === 'oldest') {
      visible.sort((a, b) => {
        const da = new Date(a.dataset.date ?? 0).getTime();
        const db = new Date(b.dataset.date ?? 0).getTime();
        return sortMode === 'newest' ? db - da : da - db;
      });
    }

    visible.forEach((col) => newsGrid.appendChild(col));

    const empty = document.getElementById('newsEmpty');
    if (empty) empty.classList.toggle('d-none', visible.length > 0);
  };

  newsSearch?.addEventListener('input', filterAndSort);
  newsSort?.addEventListener('change', filterAndSort);
});
