(() => {
  const NAV = [
    { id: 'home', href: './home.html', label: 'Home' },
    { id: 'about', href: './about.html', label: 'About' },
    { id: 'services', href: './services.html', label: 'Services' },
    { id: 'team', href: './team.html', label: 'Team' },
    { id: 'skills', href: './skills.html', label: 'Skills' },
    { id: 'finance', href: './finance.html', label: 'Finance' },
  ];

  const activePage = document.body.dataset.page || 'home';

  const navLinks = NAV.map(
    (item) =>
      `<li class="nav-item">
        <a class="nav-link${item.id === activePage ? ' active' : ''}" href="${item.href}"${item.id === activePage ? ' aria-current="page"' : ''}>${item.label}</a>
      </li>`
  ).join('');

  const headerHtml = `
    <nav class="navbar navbar-expand-lg site-navbar sticky-top">
      <div class="container">
        <a class="navbar-brand" href="./home.html">
          <img src="./Group 109.svg" alt="WeFinance" width="120" height="40">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            ${navLinks}
            <li class="nav-item ms-lg-2">
              <button type="button" class="btn btn-primary rounded-pill" data-contact>Contact Us</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>`;

  const footerHtml = `
    <footer class="site-footer">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4 col-md-6">
            <div class="footer-brand">
              <img src="./Group 109.svg" alt="WeFinance">
              <p class="small mb-3">WeFinance is the highest rated expert financial team, helping businesses grow with confidence.</p>
              <form id="newsletterForm" class="newsletter-form d-flex gap-2 flex-wrap">
                <input type="email" id="newsletterEmail" class="form-control form-control-sm" placeholder="Email for newsletter" required>
                <button type="submit" class="btn btn-primary btn-sm rounded-pill">Subscribe</button>
              </form>
            </div>
          </div>
          <div class="col-6 col-md-3 col-lg-2">
            <h6 class="text-white fw-bold mb-3">Company</h6>
            <ul class="list-unstyled d-flex flex-column gap-2">
              <li><a href="./home.html">Home</a></li>
              <li><a href="./about.html">About Us</a></li>
              <li><a href="./team.html">Our Team</a></li>
            </ul>
          </div>
          <div class="col-6 col-md-3 col-lg-2">
            <h6 class="text-white fw-bold mb-3">Services</h6>
            <ul class="list-unstyled d-flex flex-column gap-2">
              <li><a href="./services.html">Our Services</a></li>
              <li><a href="./skills.html">Skills</a></li>
              <li><a href="./finance.html">Finance</a></li>
            </ul>
          </div>
          <div class="col-md-6 col-lg-4">
            <h6 class="text-white fw-bold mb-3">Follow us</h6>
            <div class="d-flex gap-3">
              <a href="#" class="social-link" aria-label="Facebook"><img src="./image 106.svg" alt=""></a>
              <a href="#" class="social-link" aria-label="Instagram"><img src="./image 107.svg" alt=""></a>
              <a href="#" class="social-link" aria-label="Twitter"><img src="./image 108.svg" alt=""></a>
            </div>
          </div>
        </div>
        <div class="site-footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>&copy; <span id="footerYear"></span> WeFinance. All rights reserved.</span>
          <div class="d-flex gap-3">
            <a href="#">Help</a>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
    <button type="button" id="scrollTopBtn" class="scroll-top-btn" aria-label="Scroll to top">↑</button>`;

  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');
  if (headerEl) headerEl.outerHTML = headerHtml;
  if (footerEl) footerEl.outerHTML = footerHtml;

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const navbar = document.querySelector('.site-navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    });
  }

  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-contact]');
    if (!btn) return;
    e.preventDefault();

    const name = prompt('Ismingizni kiriting (ixtiyoriy):')?.trim();
    if (name === null) return;

    const contacts = JSON.parse(localStorage.getItem('wefinance-contacts') || '[]');
    contacts.push({ name: name || 'Mehmon', date: new Date().toISOString(), page: activePage });
    localStorage.setItem('wefinance-contacts', JSON.stringify(contacts));

    console.log('[layout.js] Yangi contact:', contacts[contacts.length - 1]);
    alert(`Rahmat${name ? `, ${name}` : ''}! Tez orada mutaxassislarimiz bog'lanishadi.`);
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput?.value.trim() ?? '';

    if (!email.includes('@') || !email.includes('.')) {
      alert('Iltimos, to\'g\'ri email kiriting.');
      return;
    }

    const subs = JSON.parse(localStorage.getItem('wefinance-newsletter') || '[]');
    if (subs.includes(email.toLowerCase())) {
      alert('Bu email allaqachon ro\'yxatdan o\'tgan.');
      return;
    }

    subs.push(email.toLowerCase());
    localStorage.setItem('wefinance-newsletter', JSON.stringify(subs));
    emailInput.value = '';
    alert('Obuna muvaffaqiyatli! Yangiliklar emailingizga yuboriladi.');
  });

  const scrollBtn = document.getElementById('scrollTopBtn');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
