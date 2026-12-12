// Меню на мобильных
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
// Фильтр каталога по категории
document.querySelectorAll('input[name="category"]').forEach(radio => {
  radio.addEventListener('change', () => {
    document.querySelectorAll('#products .card').forEach(card => {
      card.hidden = radio.value !== 'all' && card.dataset.category !== radio.value;
    });
  });
});
// Модальное окно (элемент dialog)
document.querySelectorAll('[data-open-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const dlg = document.getElementById(btn.dataset.openModal);
    if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
  });
});
// Форма заявки (демо)
const form = document.querySelector('.order-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('form-status').textContent = 'Спасибо! Заявка принята (демо, данные не отправляются).';
    form.reset();
  });
}
// Запасная картинка, если ссылка не загрузилась
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    if (img.dataset.fallback) return;
    img.dataset.fallback = '1';
    img.removeAttribute('srcset');
    img.src = 'https://placehold.co/640x480/fde8ef/a3294f.png?text=No+image';
  });
});
