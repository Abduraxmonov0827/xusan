document.addEventListener('DOMContentLoaded', () => {
  const reviews = [
    '"Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."',
    '"WeFinance transformed how we manage our company finances — highly recommended."',
  ];
  let index = 0;
  const quoteEl = document.querySelector('.finance-quote');

  const update = () => {
    if (!quoteEl) return;
    quoteEl.style.opacity = '0';
    setTimeout(() => {
      quoteEl.textContent = reviews[index];
      quoteEl.style.opacity = '1';
      quoteEl.style.transition = 'opacity 0.4s';
    }, 200);
  };

  document.querySelector('.finance-next')?.addEventListener('click', () => {
    index = (index + 1) % reviews.length;
    update();
  });

  document.querySelector('.finance-prev')?.addEventListener('click', () => {
    index = (index - 1 + reviews.length) % reviews.length;
    update();
  });
});
