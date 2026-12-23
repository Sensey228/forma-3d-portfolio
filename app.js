const dialog = document.querySelector('#order');
const form = document.querySelector('#order-form');
const status = document.querySelector('#status');
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
  status.hidden = true;
  dialog.showModal();
}));
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  status.textContent = 'Сценарий завершён. Заявка осталась в этом окне и не отправлена.';
  status.hidden = false;
});
