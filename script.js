const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    document.body.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const offsetInput = document.getElementById('offset');
const offsetValue = document.getElementById('offsetValue');
const calculator = document.getElementById('calculator');
const savings = document.getElementById('savings');

if (offsetInput && offsetValue) {
  const updateOffset = () => {
    offsetValue.textContent = `${offsetInput.value}%`;
  };
  offsetInput.addEventListener('input', updateOffset);
  updateOffset();
}

if (calculator && savings) {
  calculator.addEventListener('submit', (event) => {
    event.preventDefault();
    const bill = Number(new FormData(calculator).get('bill'));
    const offset = Number(offsetInput.value) / 100;

    if (!Number.isFinite(bill) || bill <= 0) {
      savings.textContent = 'Informe um valor válido para a conta de energia.';
      return;
    }

    const reducedBill = bill * (1 - offset);
    const monthlySavings = bill - reducedBill;
    const yearlySavings = monthlySavings * 12;

    savings.innerHTML = `
      <strong>Você pode economizar cerca de R$ ${monthlySavings.toFixed(2)} por mês</strong>
      <br />
      Isso representa aproximadamente R$ ${yearlySavings.toFixed(2)} por ano em redução na sua conta.
    `;
  });
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!prefersReducedMotion.matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document
    .querySelectorAll('.section, .benefit, .solution-card, .project-card, .testimonial, .faq details')
    .forEach((el) => {
      el.classList.add('will-animate');
      observer.observe(el);
    });
}
