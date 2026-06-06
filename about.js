document.addEventListener('DOMContentLoaded', () => {
  const FALLBACK_JOBS = [
    { id: 1, title: 'Accounting Manager', location: 'Remote/World Wide', category: 'accounting', salary: 5200 },
    { id: 2, title: 'Sales Marketing', location: 'Remote/World Wide', category: 'marketing', salary: 4100 },
    { id: 3, title: 'Tax Accounting', location: 'Remote/World Wide', category: 'accounting', salary: 4800 },
    { id: 4, title: 'UI/UX Designer', location: 'Remote/World Wide', category: 'design', salary: 3900 },
    { id: 5, title: 'Developer', location: 'Remote/World Wide', category: 'tech', salary: 5500 },
    { id: 6, title: 'Product Designer', location: 'Remote/World Wide', category: 'design', salary: 4200 },
  ];

  let jobs = [];
  const appliedKey = 'wefinance-applied-jobs';

  const locationInput = document.getElementById('locationInput');
  const jobInput = document.getElementById('jobInput');
  const searchBtn = document.getElementById('searchBtn');
  const viewAllBtn = document.getElementById('viewAllBtn');
  const sortSelect = document.getElementById('jobSort');
  const jobsContainer = document.getElementById('jobsContainer');
  const jobsCount = document.getElementById('jobsCount');
  const jobsLoading = document.getElementById('jobsLoading');

  if (!jobsContainer) return;

  const getAppliedIds = () => {
    try {
      return JSON.parse(localStorage.getItem(appliedKey) || '[]');
    } catch {
      return [];
    }
  };

  const sortJobs = (list, mode) => {
    const copy = [...list];
    if (mode === 'az') {
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (mode === 'za') {
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    }
    if (mode === 'salary') {
      return copy.sort((a, b) => (b.salary ?? 0) - (a.salary ?? 0));
    }
    return copy;
  };

  const filterJobs = () => {
    const location = locationInput?.value.trim().toLowerCase() ?? '';
    const keyword = jobInput?.value.trim().toLowerCase() ?? '';

    const filtered = jobs.filter((job) => {
      const matchLocation = !location || job.location.toLowerCase().includes(location);
      const matchTitle =
        !keyword ||
        job.title.toLowerCase().includes(keyword) ||
        job.category.toLowerCase().includes(keyword);
      return matchLocation && matchTitle;
    });

    return sortJobs(filtered, sortSelect?.value ?? 'default');
  };

  const renderJobs = (list) => {
    jobsContainer.innerHTML = '';
    const appliedIds = getAppliedIds();

    if (list.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'jobs-empty';
      empty.textContent = "Hech qanday vakansiya topilmadi. Boshqa kalit so'z bilan qidiring.";
      jobsContainer.appendChild(empty);
      if (jobsCount) jobsCount.textContent = '0 ta vakansiya';
      return;
    }

    const fragment = document.createDocumentFragment();

    list.forEach((job) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.dataset.jobId = String(job.id);

      const isApplied = appliedIds.includes(job.id);
      const salaryText = job.salary ? `$${job.salary.toLocaleString()}/mo` : '';

      card.innerHTML = `
        <div class="card-body">
          <p class="text-muted small mb-1">${job.location}</p>
          <h2 class="card-title h5">${job.title}</h2>
          <p class="badge bg-light text-primary mb-2">${job.category}</p>
          ${salaryText ? `<p class="small text-muted mb-2">${salaryText}</p>` : ''}
          <p class="card-text small">Far far away, behind the word mountains, far from the countries.</p>
          <button type="button" class="btn ${isApplied ? 'btn-success' : 'btn-primary'} rounded-pill apply-btn" ${isApplied ? 'disabled' : ''}>
            ${isApplied ? 'Applied' : 'Apply Now'}
          </button>
        </div>`;
      fragment.appendChild(card);
    });

    jobsContainer.appendChild(fragment);

    if (jobsCount) {
      const totalSalary = list.reduce((sum, job) => sum + (job.salary ?? 0), 0);
      const avg = Math.round(totalSalary / list.length);
      jobsCount.textContent = `${list.length} ta vakansiya · o'rtacha maosh ~$${avg.toLocaleString()}`;
    }
  };

  const applyFilters = () => renderJobs(filterJobs());

  const loadJobs = async () => {
    if (jobsLoading) jobsLoading.classList.remove('d-none');
    try {
      const response = await fetch('./data/jobs.json');
      if (!response.ok) throw new Error('Jobs fetch failed');
      jobs = await response.json();
      console.log('[about.js] Vakansiyalar API dan yuklandi:', jobs.length);
    } catch (error) {
      jobs = FALLBACK_JOBS;
      console.warn('[about.js] Fallback ishlatildi:', error.message);
    } finally {
      if (jobsLoading) jobsLoading.classList.add('d-none');
      applyFilters();
    }
  };

  loadJobs();

  searchBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    applyFilters();
  });

  viewAllBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (locationInput) locationInput.value = '';
    if (jobInput) jobInput.value = '';
    if (sortSelect) sortSelect.value = 'default';
    applyFilters();
  });

  sortSelect?.addEventListener('change', applyFilters);

  [locationInput, jobInput].forEach((input) => {
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyFilters();
      }
    });
  });

  jobsContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('.apply-btn');
    if (!btn || btn.disabled) return;

    const card = btn.closest('[data-job-id]');
    const jobId = Number(card?.dataset.jobId);
    const job = jobs.find((item) => item.id === jobId);
    if (!job) return;

    const confirmed = confirm(`"${job.title}" lavozimiga ariza topshirmoqchimisiz?`);
    if (!confirmed) return;

    const appliedIds = [...new Set([...getAppliedIds(), jobId])];
    localStorage.setItem(appliedKey, JSON.stringify(appliedIds));

    btn.textContent = 'Applied';
    btn.classList.replace('btn-primary', 'btn-success');
    btn.disabled = true;

    alert(`Tabriklaymiz! "${job.title}" uchun arizangiz qabul qilindi.`);
  });
});
