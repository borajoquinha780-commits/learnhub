// JS nativo: eventos e manipulação do DOM.
document.querySelectorAll('.faq-button').forEach(button => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = open;
    button.querySelector('span').textContent = open ? '+' : '−';
  });
});
