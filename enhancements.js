(() => {
  const pageKey = window.location.pathname.split('/').pop() || 'index.html';
  const folderKey = window.location.pathname.split('/').slice(-2, -1)[0] || 'project';
  const draftKey = `${folderKey}-${pageKey}-drafts`;

  let drafts = {};
  try {
    drafts = JSON.parse(localStorage.getItem(draftKey) || '{}');
  } catch {
    drafts = {};
  }

  const fields = Array.from(document.querySelectorAll('input, textarea, select')).filter((el) => {
    const type = (el.getAttribute('type') || '').toLowerCase();
    return !['button', 'submit', 'reset', 'file', 'hidden'].includes(type);
  });

  fields.forEach((el, index) => {
    const key = el.name || el.id || `field-${index}`;
    if (drafts[key] !== undefined) {
      if (el.type === 'checkbox' || el.type === 'radio') {
        el.checked = Boolean(drafts[key]);
      } else {
        el.value = drafts[key];
      }
    }

    const saveDraft = () => {
      drafts[key] = el.type === 'checkbox' || el.type === 'radio' ? el.checked : el.value;
      localStorage.setItem(draftKey, JSON.stringify(drafts));
    };

    el.addEventListener('input', saveDraft);
    el.addEventListener('change', saveDraft);
  });

  document.querySelectorAll('img:not([loading])').forEach((img, i) => {
    if (i > 2) img.setAttribute('loading', 'lazy');
  });

  const loader = document.createElement('div');
  loader.className = 'page-loading';
  loader.innerHTML = '<div class="spinner" role="status" aria-label="Loading"></div>';
  document.body.prepend(loader);
  setTimeout(() => loader.classList.add('hidden'), 400);
})();
