document.addEventListener('DOMContentLoaded', () => {
  const reviews = [
    '"Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."',
    '"Professional team with outstanding financial expertise and dedication."',
  ];
  let index = 0;
  const quoteEl = document.querySelector('.testimonial-quote');

  const update = () => {
    if (!quoteEl) return;
    quoteEl.style.opacity = '0';
    setTimeout(() => {
      quoteEl.textContent = reviews[index];
      quoteEl.style.opacity = '1';
      quoteEl.style.transition = 'opacity 0.4s';
    }, 200);
  };

  document.querySelector('.team-next')?.addEventListener('click', () => {
    index = (index + 1) % reviews.length;
    update();
  });

  document.querySelector('.team-prev')?.addEventListener('click', () => {
    index = (index - 1 + reviews.length) % reviews.length;
    update();
  });
});
