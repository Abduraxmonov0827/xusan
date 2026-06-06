document.addEventListener('DOMContentLoaded', () => {
  const progressBars = document.querySelectorAll('.skill-block .progress-bar');

  const animateBars = () => {
    progressBars.forEach((bar) => {
      const match = bar.getAttribute('style')?.match(/(\d+)%/);
      const value = match?.[1] ?? '0';
      bar.style.width = '0%';
      setTimeout(() => {
        bar.style.width = `${value}%`;
        bar.style.transition = 'width 1.2s ease-out';
      }, 150);
    });
  };

  const skillBlock = document.querySelector('.skill-block');
  if (skillBlock) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateBars();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(skillBlock);
  }

  const reviews = [
    { text: '"Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."', name: 'Petra Berger', role: 'CEO PT Washington' },
    { text: '"Excellent financial advice and professional team. They helped our business grow significantly."', name: 'John Doe', role: 'Founder of TechFlow' },
  ];
  let index = 0;

  const textEl = document.querySelector('.testimonial-text');
  const nameEl = document.querySelector('.testimonial-name');
  const roleEl = document.querySelector('.testimonial-role');
  const nextBtn = document.querySelector('.nav-arrow-btn.next');
  const prevBtn = document.querySelector('.nav-arrow-btn.prev');

  const updateReview = (i) => {
    if (!textEl) return;
    textEl.style.opacity = '0';
    setTimeout(() => {
      textEl.textContent = reviews[i].text;
      if (nameEl) nameEl.textContent = reviews[i].name;
      if (roleEl) roleEl.textContent = reviews[i].role;
      textEl.style.opacity = '1';
      textEl.style.transition = 'opacity 0.4s';
    }, 250);
  };

  nextBtn?.addEventListener('click', () => {
    index = (index + 1) % reviews.length;
    updateReview(index);
  });

  prevBtn?.addEventListener('click', () => {
    index = (index - 1 + reviews.length) % reviews.length;
    updateReview(index);
  });
});
