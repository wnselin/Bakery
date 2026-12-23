'use strict';

const PHONE_RE = /^[\d\s()+-]{10,}$/;

const filters = document.getElementById('filters');
const menuGrid = document.getElementById('menuGrid');
const orderForm = document.getElementById('orderForm');
const formStatus = document.getElementById('formStatus');
const messageField = orderForm.elements.message;

filters.addEventListener('click', (event) => {
  const tab = event.target.closest('.tab');
  if (!tab || tab.classList.contains('is-active')) return;

  filters.querySelectorAll('.tab').forEach((button) => {
    const active = button === tab;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  const category = tab.dataset.filter;
  menuGrid.querySelectorAll('.row').forEach((row) => {
    row.hidden = category !== 'all' && row.dataset.category !== category;
  });
});

menuGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.row__add');
  if (!button) return;

  const line = `${button.dataset.title} — ${button.dataset.price}`;
  messageField.value = messageField.value ? `${messageField.value}\n${line}` : line;

  button.textContent = 'Добавлено';
  button.classList.add('is-added');
  clearTimeout(button.resetTimer);
  button.resetTimer = setTimeout(() => {
    button.textContent = 'В заказ';
    button.classList.remove('is-added');
  }, 1200);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  orderForm.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
});

orderForm.querySelectorAll('input').forEach((input) => {
  input.addEventListener('input', () => input.classList.remove('is-error'));
});

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const { name, phone } = orderForm.elements;
  [name, phone].forEach((field) => field.classList.remove('is-error'));
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  let valid = true;
  if (name.value.trim().length < 2) {
    name.classList.add('is-error');
    valid = false;
  }
  if (!PHONE_RE.test(phone.value.trim())) {
    phone.classList.add('is-error');
    valid = false;
  }

  if (!valid) {
    formStatus.textContent = 'Укажите имя и телефон в корректном формате.';
    formStatus.classList.add('is-error');
    (name.classList.contains('is-error') ? name : phone).focus();
    return;
  }

  orderForm.reset();
  formStatus.textContent = 'Проверка пройдена. Для подтверждения заказа позвоните по телефону из раздела контактов.';
  formStatus.classList.add('is-success');
});

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

function setNav(open) {
  burger.classList.toggle('is-open', open);
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  document.body.classList.toggle('is-locked', open);
}

burger.addEventListener('click', () => {
  setNav(!nav.classList.contains('is-open'));
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('.nav__link')) setNav(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setNav(false);
});

const desktopQuery = window.matchMedia('(min-width: 993px)');
desktopQuery.addEventListener('change', (event) => {
  if (event.matches) setNav(false);
});

const statusChip = document.getElementById('statusChip');
const statusText = document.getElementById('statusText');

function getMoscowHour() {
  try {
    const parts = new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow',
      hour: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(new Date());
    const hour = parts.find((part) => part.type === 'hour');
    if (hour) return Number(hour.value);
  } catch {
  }
  return new Date().getHours();
}

function updateStatus() {
  const hour = getMoscowHour();
  const open = hour >= 7 && hour < 21;

  statusChip.classList.toggle('is-closed', !open);
  if (open) {
    statusText.textContent = 'Открыто до 21:00';
  } else {
    statusText.textContent = hour < 7
      ? 'Закрыто · откроемся в 07:00'
      : 'Закрыто · откроемся завтра в 07:00';
  }
}

updateStatus();
setInterval(updateStatus, 30000);

document.getElementById('yearNow').textContent = new Date().getFullYear();
