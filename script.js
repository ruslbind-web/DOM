// =====================================================
// Задача 1. Переключатель темы
// =====================================================
const page = document.getElementById('page');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeStatus = document.getElementById('theme-status');
let isDarkTheme = false;

themeToggleBtn.addEventListener('click', () => {
  isDarkTheme = !isDarkTheme;
  page.classList.toggle('dark-theme', isDarkTheme);
  themeToggleBtn.textContent = isDarkTheme ? 'Светлая тема' : 'Тёмная тема';
  themeStatus.textContent = isDarkTheme ? 'тёмная' : 'светлая';
});

// =====================================================
// Задача 2. Счётчик символов в поле ввода
// =====================================================
const charInput = document.getElementById('char-input');
const charCounter = document.getElementById('char-counter');
const CHAR_LIMIT = 100;

charInput.addEventListener('input', () => {
  const length = charInput.value.length;
  charCounter.textContent = `Введено: ${length} / ${CHAR_LIMIT}`;
  charCounter.classList.toggle('is-over', length > CHAR_LIMIT);
});

// =====================================================
// Задача 3. Список дел
// =====================================================
const todoInput = document.getElementById('todo-input');
const todoAddBtn = document.getElementById('todo-add');
const todoList = document.getElementById('todo-list');

function addTodoItem() {
  const text = todoInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.className = 'todo-item';

  const span = document.createElement('span');
  span.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn btn-sm delete-btn';
  deleteBtn.textContent = 'Удалить';

  li.append(span, deleteBtn);
  todoList.append(li);

  todoInput.value = '';
  todoInput.focus();
}

todoAddBtn.addEventListener('click', addTodoItem);
todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodoItem();
});

// Делегирование событий для удаления пунктов
todoList.addEventListener('click', (e) => {
  const btn = e.target.closest('.delete-btn');
  if (!btn) return;
  btn.closest('li').remove();
});

// =====================================================
// Задача 4. Фильтр карточек по поиску
// =====================================================
const fruitSearch = document.getElementById('fruit-search');
const fruitCards = document.querySelectorAll('.fruit-card');

fruitSearch.addEventListener('input', () => {
  const query = fruitSearch.value.trim().toLowerCase();
  fruitCards.forEach((card) => {
    const title = card.textContent.toLowerCase();
    card.hidden = !title.includes(query);
  });
});

// =====================================================
// Задача 5. Галерея с увеличением
// =====================================================
function makeSvgDataUrl(bg1, bg2, label, shapeSvg) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#g)"/>
      ${shapeSvg}
      <text x="32" y="382" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="700" opacity="0.92">${label}</text>
    </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

const gallerySources = [
  makeSvgDataUrl('#ff7e5f', '#feb47b', 'Закат над морем', '<circle cx="480" cy="140" r="64" fill="#fff3b0" opacity="0.9"/><path d="M0 280 Q160 250 320 280 T640 280 L640 420 L0 420 Z" fill="#1d3557" opacity="0.55"/>'),
  makeSvgDataUrl('#2b5876', '#4e4376', 'Горное озеро', '<polygon points="60,320 230,120 400,320" fill="#1f2937" opacity="0.7"/><polygon points="240,320 420,90 600,320" fill="#111827" opacity="0.65"/><rect y="300" width="640" height="120" fill="#38bdf8" opacity="0.25"/>'),
  makeSvgDataUrl('#134e5e', '#71b280', 'Лесная тропа', '<polygon points="120,300 180,140 240,300" fill="#0f3d3e" opacity="0.8"/><polygon points="260,310 330,100 400,310" fill="#14532d" opacity="0.8"/><polygon points="430,300 500,150 570,300" fill="#0f3d3e" opacity="0.75"/>'),
  makeSvgDataUrl('#0f2027', '#2c5364', 'Северное сияние', '<path d="M0 200 Q160 80 320 180 T640 120 L640 240 Q480 280 320 210 T0 260 Z" fill="#34d399" opacity="0.45"/><path d="M0 160 Q180 260 360 120 T640 180 L640 220 Q460 180 320 230 T0 220 Z" fill="#60a5fa" opacity="0.35"/>'),
];

const thumbsContainer = document.getElementById('gallery-thumbs');
const thumbs = document.querySelectorAll('.thumb');
const galleryPreview = document.getElementById('gallery-preview');
const galleryCaption = document.getElementById('gallery-caption');

thumbs.forEach((img, index) => {
  img.src = gallerySources[index];
});
galleryPreview.src = gallerySources[0];
galleryCaption.textContent = thumbs[0].dataset.title;

thumbsContainer.addEventListener('click', (e) => {
  const clicked = e.target.closest('.thumb');
  if (!clicked) return;

  thumbs.forEach((thumb) => thumb.classList.remove('active'));
  clicked.classList.add('active');
  galleryPreview.src = clicked.src;
  galleryCaption.textContent = clicked.dataset.title;
});

// =====================================================
// Задача 6. Форма с валидацией
// =====================================================
const contactForm = document.getElementById('contact-form');
const formName = document.getElementById('form-name');
const formEmail = document.getElementById('form-email');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const formSuccess = document.getElementById('form-success');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  nameError.textContent = '';
  emailError.textContent = '';
  formSuccess.textContent = '';

  const name = formName.value.trim();
  const email = formEmail.value.trim();
  let isValid = true;

  if (!name) {
    nameError.textContent = 'Введите имя.';
    isValid = false;
  }

  if (!email.includes('@') || !email.includes('.')) {
    emailError.textContent = 'Email должен содержать @ и точку.';
    isValid = false;
  }

  if (isValid) {
    formSuccess.textContent = 'Успешно';
  }
});

// =====================================================
// Задача 7. Аккордеон (FAQ)
// =====================================================
const faq = document.getElementById('faq');
const faqItems = faq.querySelectorAll('.faq-item');

faq.addEventListener('click', (e) => {
  const questionBtn = e.target.closest('.faq-question');
  if (!questionBtn) return;

  const currentItem = questionBtn.closest('.faq-item');
  const currentAnswer = currentItem.querySelector('.faq-answer');
  const willOpen = currentAnswer.hidden;

  // Закрываем все пункты
  faqItems.forEach((item) => {
    item.querySelector('.faq-answer').hidden = true;
    item.querySelector('.faq-icon').textContent = '+';
  });

  // Если кликнули по закрытому — открываем его
  if (willOpen) {
    currentAnswer.hidden = false;
    currentItem.querySelector('.faq-icon').textContent = '−';
  }
});

// =====================================================
// Задача 8. Таймер обратного отсчёта
// =====================================================
const timerDisplay = document.getElementById('timer-display');
const timerStartBtn = document.getElementById('timer-start');
const timerStopBtn = document.getElementById('timer-stop');

let seconds = 10;
let timerId = null;

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

timerStartBtn.addEventListener('click', () => {
  if (timerId !== null) return; // не запускаем второй таймер

  if (seconds === 0) {
    seconds = 10;
  }
  timerDisplay.textContent = String(seconds);

  timerId = setInterval(() => {
    seconds -= 1;
    if (seconds <= 0) {
      seconds = 0;
      stopTimer();
      timerDisplay.textContent = 'Время вышло!';
    } else {
      timerDisplay.textContent = String(seconds);
    }
  }, 1000);
});

timerStopBtn.addEventListener('click', stopTimer);

// =====================================================
// Задача 9. Список с выделением
// =====================================================
const selectableList = document.getElementById('selectable-list');
const selectableItems = selectableList.querySelectorAll('.selectable-item');
const selectedOutput = document.getElementById('selected-output');

selectableList.addEventListener('click', (e) => {
  const item = e.target.closest('.selectable-item');
  if (!item) return;

  selectableItems.forEach((el) => el.classList.remove('selected'));
  item.classList.add('selected');
  selectedOutput.textContent = item.textContent;
});

// =====================================================
// Задача 10. Мини-корзина
// =====================================================
const productsContainer = document.getElementById('products');
const cartList = document.getElementById('cart-list');
const cartEmpty = document.getElementById('cart-empty');
const cartTotal = document.getElementById('cart-total');

const cart = new Map(); // id -> { id, name, price, qty }

function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' ₽';
}

function renderCart() {
  cartList.textContent = '';
  let total = 0;

  cart.forEach((item) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    const li = document.createElement('li');
    li.className = 'cart-item';
    li.dataset.id = item.id;

    const info = document.createElement('span');
    info.textContent = `${item.name} × ${item.qty} — ${formatPrice(subtotal)}`;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-sm remove-from-cart';
    removeBtn.textContent = 'Удалить';

    li.append(info, removeBtn);
    cartList.append(li);
  });

  cartEmpty.hidden = cart.size > 0;
  cartTotal.textContent = formatPrice(total);

  // Обновляем бейджи «Уже в корзине» на карточках товаров
  productsContainer.querySelectorAll('.product-card').forEach((card) => {
    const badge = card.querySelector('.in-cart-badge');
    badge.hidden = !cart.has(card.dataset.id);
  });
}

productsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-to-cart');
  if (!btn) return;

  const card = btn.closest('.product-card');
  const id = card.dataset.id;
  const name = card.dataset.name;
  const price = Number(card.dataset.price);

  if (cart.has(id)) {
    cart.get(id).qty += 1;
  } else {
    cart.set(id, { id, name, price, qty: 1 });
  }

  renderCart();
});

cartList.addEventListener('click', (e) => {
  const btn = e.target.closest('.remove-from-cart');
  if (!btn) return;

  const id = btn.closest('.cart-item').dataset.id;
  cart.delete(id);
  renderCart();
});
