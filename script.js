const getEl = (id) => document.getElementById(id);
const root = document.documentElement;
const memory = {};
let isSignUp = false;
let isBusy = false;
let touchStart = null;
let currentError = null;
let capsLockOn = false;
let language = 'en';
let headlineIndex = 0;

// Text for each language
const translations = {
  en: {
    code: 'en',
    welcome: 'Welcome back',
    welcomeNew: 'Create your account',
    signIn: 'Sign in',
    signUpTab: 'Sign up',
    createAccount: 'Create account',
    nameLabel: 'Name',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    confirmLabel: 'Confirm password',
    show: 'Show',
    hide: 'Hide',
    capsLock: 'Caps Lock is on',
    minLength: 'Use at least 8 characters',
    strength: ['Weak password', 'Fair password', 'Good password', 'Strong password'],
    signOut: 'Sign out',
    themeToggle: 'Toggle theme',
    menu: 'Open or close menu',
    settings: 'Settings',
    darkTheme: 'Dark theme',
    motion: 'Reduce motion',
    loading: 'Loading',
    errName: 'Name: 2 to 30 letters.',
    errEmail: 'Enter a valid email.',
    errPassword: 'Enter your password.',
    errTooLong: 'Password can have up to 80 characters.',
    errWait: 'Too many attempts. Wait {n} seconds.',
    errTooShort: 'Password needs at least 8 characters.',
    errMismatch: 'Passwords do not match.',
    errExists: 'This email already has an account. Use Sign in.',
    errWrong: 'Wrong email or password.',
    errGeneric: 'Something went wrong. Try again.',
    headlines: [
      'Sign in and pick up where you left off.',
      'Good to have you back.',
      'Your things are waiting for you.',
      'One sign-in and you are in.',
      'New here? Create your account.',
    ],
  },
  pt: {
    code: 'pt-BR',
    welcome: 'Bem-vindo de volta',
    welcomeNew: 'Crie sua conta',
    signIn: 'Entrar',
    signUpTab: 'Criar conta',
    createAccount: 'Criar conta',
    nameLabel: 'Nome',
    emailLabel: 'E-mail',
    passwordLabel: 'Senha',
    confirmLabel: 'Confirmar senha',
    show: 'Mostrar',
    hide: 'Ocultar',
    capsLock: 'Caps Lock está ligado',
    minLength: 'Use pelo menos 8 caracteres',
    strength: ['Senha fraca', 'Senha razoável', 'Senha boa', 'Senha forte'],
    signOut: 'Sair',
    themeToggle: 'Alternar tema',
    menu: 'Abrir ou fechar menu',
    settings: 'Configurações',
    darkTheme: 'Tema escuro',
    motion: 'Reduzir movimento',
    loading: 'Carregando',
    errName: 'Nome: de 2 a 30 letras.',
    errEmail: 'Digite um e-mail válido.',
    errPassword: 'Digite sua senha.',
    errTooLong: 'A senha pode ter no máximo 80 caracteres.',
    errWait: 'Muitas tentativas. Espere {n} segundos.',
    errTooShort: 'A senha precisa ter pelo menos 8 caracteres.',
    errMismatch: 'As senhas não são iguais.',
    errExists: 'Esse e-mail já tem conta. Use a aba Entrar.',
    errWrong: 'E-mail ou senha incorretos.',
    errGeneric: 'Não foi possível continuar. Tente de novo.',
    headlines: [
      'Entre e continue de onde parou.',
      'Que bom ter você de volta.',
      'Suas coisas estão te esperando.',
      'Um login e você já está dentro.',
      'Novo por aqui? Crie sua conta.',
    ],
  },
  ru: {
    code: 'ru',
    welcome: 'С возвращением',
    welcomeNew: 'Создайте аккаунт',
    signIn: 'Войти',
    signUpTab: 'Регистрация',
    createAccount: 'Создать аккаунт',
    nameLabel: 'Имя',
    emailLabel: 'Эл. почта',
    passwordLabel: 'Пароль',
    confirmLabel: 'Повторите пароль',
    show: 'Показать',
    hide: 'Скрыть',
    capsLock: 'Включён Caps Lock',
    minLength: 'Минимум 8 символов',
    strength: ['Слабый пароль', 'Средний пароль', 'Хороший пароль', 'Надёжный пароль'],
    signOut: 'Выйти',
    themeToggle: 'Сменить тему',
    menu: 'Открыть или закрыть меню',
    settings: 'Настройки',
    darkTheme: 'Тёмная тема',
    motion: 'Меньше анимации',
    loading: 'Загрузка',
    errName: 'Имя: от 2 до 30 букв.',
    errEmail: 'Введите корректный адрес почты.',
    errPassword: 'Введите пароль.',
    errTooLong: 'Пароль не длиннее 80 символов.',
    errWait: 'Слишком много попыток. Подождите {n} сек.',
    errTooShort: 'Пароль должен быть не короче 8 символов.',
    errMismatch: 'Пароли не совпадают.',
    errExists: 'Аккаунт с этой почтой уже есть. Войдите.',
    errWrong: 'Неверная почта или пароль.',
    errGeneric: 'Что-то пошло не так. Попробуйте ещё раз.',
    headlines: [
      'Войдите и продолжайте с того же места.',
      'Рады видеть вас снова.',
      'Ваши вещи ждут вас.',
      'Один вход, и вы внутри.',
      'Впервые здесь? Создайте аккаунт.',
    ],
  },
  es: {
    code: 'es',
    welcome: 'Bienvenido de nuevo',
    welcomeNew: 'Crea tu cuenta',
    signIn: 'Entrar',
    signUpTab: 'Crear cuenta',
    createAccount: 'Crear cuenta',
    nameLabel: 'Nombre',
    emailLabel: 'Correo',
    passwordLabel: 'Contraseña',
    confirmLabel: 'Confirmar contraseña',
    show: 'Mostrar',
    hide: 'Ocultar',
    capsLock: 'Bloq Mayús está activado',
    minLength: 'Usa al menos 8 caracteres',
    strength: ['Contraseña débil', 'Contraseña regular', 'Contraseña buena', 'Contraseña fuerte'],
    signOut: 'Salir',
    themeToggle: 'Cambiar tema',
    menu: 'Abrir o cerrar menú',
    settings: 'Ajustes',
    darkTheme: 'Tema oscuro',
    motion: 'Reducir movimiento',
    loading: 'Cargando',
    errName: 'Nombre: de 2 a 30 letras.',
    errEmail: 'Escribe un correo válido.',
    errPassword: 'Escribe tu contraseña.',
    errTooLong: 'La contraseña admite hasta 80 caracteres.',
    errWait: 'Demasiados intentos. Espera {n} segundos.',
    errTooShort: 'La contraseña necesita al menos 8 caracteres.',
    errMismatch: 'Las contraseñas no coinciden.',
    errExists: 'Ese correo ya tiene cuenta. Usa Entrar.',
    errWrong: 'Correo o contraseña incorrectos.',
    errGeneric: 'No se pudo continuar. Inténtalo de nuevo.',
    headlines: [
      'Entra y sigue donde lo dejaste.',
      'Qué bueno tenerte de vuelta.',
      'Tus cosas te están esperando.',
      'Un acceso y ya estás dentro.',
      '¿Primera vez? Crea tu cuenta.',
    ],
  },
};
const t = (key) => translations[language][key];

const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return memory[key] ?? null;
    }
  },
  set(key, value) {
    memory[key] = value;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
};

const darkQuery = matchMedia('(prefers-color-scheme: dark)');

function applyTheme(theme) {
  root.dataset.theme = theme;
  getEl('dark-toggle').setAttribute('aria-checked', theme === 'dark');
  document.querySelector('meta[name="theme-color"]').content =
    theme === 'dark' ? '#000000' : '#ffffff';
}

function toggleTheme() {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const swap = () => {
    applyTheme(theme);
    storage.set('theme', theme);
  };
  if (!document.startViewTransition || root.classList.contains('reduced-motion')) return swap();
  const rect = getEl('theme-toggle').getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('theme-changing');
  const transition = document.startViewTransition(swap);
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: 'cubic-bezier(.65,0,.35,1)',
          pseudoElement: '::view-transition-new(root)',
        },
      ),
    )
    .catch(() => {});
  transition.finished.finally(() => root.classList.remove('theme-changing'));
}

function setMode(signUp) {
  if (isBusy) return;
  isSignUp = signUp;
  getEl('login').classList.toggle('signup', signUp);
  document.querySelectorAll('.collapse').forEach((s) => (s.inert = !signUp));
  getEl('sign-in-tab').setAttribute('aria-pressed', !signUp);
  getEl('sign-up-tab').setAttribute('aria-pressed', signUp);
  updateLabels();
  getEl('password').autocomplete = signUp ? 'new-password' : 'current-password';
  clearErrors();
}

function updateLabels() {
  getEl('title').textContent = t(isSignUp ? 'welcomeNew' : 'welcome');
  getEl('submit').textContent = t(isSignUp ? 'createAccount' : 'signIn');
}

function showMessages() {
  getEl('error').textContent = currentError
    ? t(currentError.key).replace('{n}', currentError.n)
    : '';
  getEl('caps-warning').textContent = capsLockOn ? t('capsLock') : '';
}

function clearErrors() {
  currentError = null;
  getEl('error').textContent = '';
  document.querySelectorAll('[aria-invalid]').forEach((c) => c.removeAttribute('aria-invalid'));
}

function showError(key, fieldId, n) {
  clearErrors();
  currentError = { key, n };
  showMessages();
  if (fieldId) {
    getEl(fieldId).setAttribute('aria-invalid', 'true');
    getEl(fieldId).focus();
  }
  const ficha = getEl('auth-form');
  ficha.classList.remove('shake');
  void ficha.offsetWidth;
  ficha.classList.add('shake');
}

function showPassword(visible) {
  getEl('password').type = getEl('confirm-password').type = visible ? 'text' : 'password';
  getEl('toggle-password').textContent = t(visible ? 'hide' : 'show');
}

function updateStrength() {
  const s = getEl('password').value;
  let score = [
    s.length >= 8,
    /\p{Ll}/u.test(s) && /\p{Lu}/u.test(s),
    /\d/.test(s),
    /[^\p{L}\p{N}]/u.test(s),
  ].filter(Boolean).length;
  if (s.length < 8) score = Math.min(score, 1);
  if (s) score = Math.max(score, 1);
  document.querySelector('.strength').parentElement.dataset.level = score;
  const repeated = getEl('confirm-password').value;
  getEl('confirm-password').classList.toggle('match', repeated !== '' && repeated === s);
  getEl('confirm-password').classList.toggle('mismatch', repeated !== '' && repeated !== s);
  document
    .querySelectorAll('.strength i')
    .forEach((bar, n) => bar.classList.toggle('filled', n < score));
  getEl('strength-label').textContent = s.length < 8 ? t('minLength') : t('strength')[score - 1];
}

// Password hashing and accounts
const toHex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

async function hashPassword(plainText, salt) {
  if (!window.crypto?.subtle) {
    let h = 2166136261;
    for (const char of salt + plainText) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
    return (h >>> 0).toString(16);
  }
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(plainText), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: encoder.encode(salt), iterations: 150000, hash: 'SHA-256' },
    key,
    256,
  );
  return toHex(new Uint8Array(bits));
}

function normalizeEmail(emailLabel) {
  let [user, domain] = emailLabel.split('@');
  if (domain === 'gmail.com' || domain === 'googlemail.com') {
    user = user.split('+')[0].replaceAll('.', '');
    domain = 'gmail.com';
  }
  return `${user}@${domain}`;
}

const findAccount = (users, emailLabel) =>
  Object.keys(users).find((other) => normalizeEmail(other) === normalizeEmail(emailLabel));

async function handleSubmit(event) {
  event.preventDefault();
  if (isBusy) return;
  const name = getEl('name').value.trim();
  const email = getEl('email').value.trim().toLowerCase();
  const password = getEl('password').value;
  const users = storage.get('users') || {};

  if (isSignUp && !/^[\p{L}][\p{L} .'-]{1,29}$/u.test(name)) return showError('errName', 'name');
  if (email.length > 300 || !/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(email))
    return showError('errEmail', 'email');
  if (!password) return showError('errPassword', 'password');
  if (password.length > 80) return showError('errTooLong', 'password');
  const lockout = storage.get('lockout') || { failures: 0, until: 0 };
  const wait = Math.ceil((lockout.until - Date.now()) / 1000);
  if (!isSignUp && wait > 0) return showError('errWait', null, wait);
  if (isSignUp && password.length < 8) return showError('errTooShort', 'password');
  if (isSignUp && password !== getEl('confirm-password').value)
    return showError('errMismatch', 'confirm-password');
  if (isSignUp && findAccount(users, email)) return showError('errExists', 'email');

  clearErrors();
  isBusy = true;
  getEl('submit').classList.add('loading');
  try {
    if (isSignUp) {
      const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
      const hash = await hashPassword(password, salt);
      const latest = storage.get('users') || {};
      if (findAccount(latest, email)) return showError('errExists', 'email');
      latest[email] = { name, salt, hash };
      storage.set('users', latest);
    } else {
      const account = users[findAccount(users, email)];
      if (!account || account.hash !== (await hashPassword(password, account.salt))) {
        lockout.failures++;
        if (lockout.failures >= 5) {
          lockout.failures = 0;
          lockout.until = Date.now() + 30000;
        }
        storage.set('lockout', lockout);
        return showError('errWrong', 'password');
      }
    }
    storage.set('lockout', null);
    storage.set('session', {
      email: findAccount(storage.get('users') || {}, email),
      until: Date.now() + 86400000,
    });
    isBusy = false;
    showScreen(true);
  } catch {
    showError('errGeneric');
  } finally {
    isBusy = false;
    getEl('submit').classList.remove('loading');
  }
}

function hasSession() {
  const session = storage.get('session');
  return Boolean(session && session.until > Date.now() && storage.get('users')?.[session.email]);
}

// Dashboard and session
function toggleDrawer(open) {
  getEl('dashboard').classList.toggle('open', open);
  getEl('drawer').inert = !open;
  getEl('menu-button').setAttribute('aria-expanded', open);
}

function showScreen(loggedIn) {
  getEl('login').hidden = loggedIn;
  getEl('dashboard').hidden = !loggedIn;
  toggleDrawer(loggedIn && innerWidth > 760);
  getEl('auth-form').reset();
  showPassword(false);
  updateStrength();
  capsLockOn = false;
  getEl('caps-warning').textContent = '';
  toggleSettings(false);
  setMode(false);
}

// Settings menu
function toggleSettings(open) {
  getEl('settings-menu').classList.toggle('visible', open);
  getEl('settings-button').setAttribute('aria-expanded', open);
}

function applyLanguage() {
  root.lang = t('code');
  document.querySelectorAll('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t)));
  updateLabels();
  showMessages();
  updateStrength();
  showPassword(getEl('password').type === 'text');
  renderHeadline(t('headlines')[headlineIndex]);
  [
    ['theme-toggle', 'themeToggle'],
    ['menu-button', 'menu'],
    ['settings-button', 'settings'],
    ['settings-menu', 'settings'],
  ].forEach(([id, key]) => getEl(id).setAttribute('aria-label', t(key)));
  document.querySelector('.skeleton').setAttribute('aria-label', t('loading'));
  document
    .querySelectorAll('[data-language]')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.language === language));
}

let requestId = 0;
async function changeLanguage(next) {
  toggleSettings(false);
  if (next === language) return;
  language = next;
  storage.set('language', next);
  const current = ++requestId;
  if (root.classList.contains('reduced-motion')) return applyLanguage();
  const elements = [...document.querySelectorAll('.i18n')];
  const hidden = { opacity: 0, filter: 'blur(8px)' };
  const shown = { opacity: 1, filter: 'blur(0)' };
  const exits = elements.map((el) =>
    el.animate([shown, hidden], { duration: 220, easing: 'ease-in', fill: 'forwards' }),
  );
  await Promise.all(exits.map((a) => a.finished.catch(() => {})));
  if (current !== requestId) return exits.forEach((a) => a.cancel());
  applyLanguage();
  exits.forEach((a) => a.cancel());
  elements.forEach((el, i) =>
    el.animate([hidden, shown], {
      duration: 450,
      delay: i * 30,
      easing: 'ease-out',
      fill: 'backwards',
    }),
  );
}

getEl('settings-button').onclick = () =>
  toggleSettings(!getEl('settings-menu').classList.contains('visible'));
document
  .querySelectorAll('[data-language]')
  .forEach((b) => (b.onclick = () => changeLanguage(b.dataset.language)));
addEventListener('click', (e) => {
  if (!e.target.closest('#settings-button, #settings-menu')) toggleSettings(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggleSettings(false);
});

applyTheme(storage.get('theme') || (darkQuery.matches ? 'dark' : 'light'));
darkQuery.addEventListener('change', (e) => {
  if (!storage.get('theme')) applyTheme(e.matches ? 'dark' : 'light');
});

function setReducedMotion(on) {
  root.classList.toggle('reduced-motion', on);
  getEl('motion-toggle').setAttribute('aria-checked', on);
}

setReducedMotion(
  storage.get('motion-toggle') ?? matchMedia('(prefers-reduced-motion: reduce)').matches,
);
getEl('motion-toggle').onclick = () => {
  const on = !root.classList.contains('reduced-motion');
  setReducedMotion(on);
  storage.set('motion-toggle', on);
};
getEl('dark-toggle').onclick = toggleTheme;
getEl('theme-toggle').onclick = toggleTheme;
getEl('sign-in-tab').onclick = () => setMode(false);
getEl('sign-up-tab').onclick = () => setMode(true);
getEl('toggle-password').onclick = () => showPassword(getEl('password').type === 'password');
getEl('password').addEventListener('input', updateStrength);
getEl('confirm-password').addEventListener('input', updateStrength);
getEl('auth-form').addEventListener('input', clearErrors);
getEl('auth-form').addEventListener('submit', handleSubmit);
['keydown', 'keyup'].forEach((type) =>
  getEl('auth-form').addEventListener(type, (e) => {
    if (e.target.type && e.getModifierState) {
      capsLockOn = e.getModifierState('CapsLock');
      showMessages();
    }
  }),
);
getEl('menu-button').onclick = () => toggleDrawer(!getEl('dashboard').classList.contains('open'));
getEl('overlay').onclick = () => toggleDrawer(false);
getEl('sign-out').onclick = () => {
  storage.set('session', null);
  showScreen(false);
};
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggleDrawer(false);
});
addEventListener(
  'touchstart',
  (e) => (touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY }),
  { passive: true },
);
addEventListener(
  'touchend',
  (e) => {
    if (!touchStart || getEl('dashboard').hidden) return;
    const deltaX = e.changedTouches[0].clientX - touchStart.x;
    const deltaY = Math.abs(e.changedTouches[0].clientY - touchStart.y);
    if (Math.abs(deltaX) > 60 && deltaY < 60) toggleDrawer(deltaX > 0);
    touchStart = null;
  },
  { passive: true },
);
addEventListener('storage', (e) => {
  if (e.key === 'session') showScreen(hasSession());
});
setInterval(() => {
  if (!getEl('dashboard').hidden && !hasSession()) showScreen(false);
}, 60000);

const saved = storage.get('language');
if (Object.hasOwn(translations, saved)) language = saved;
const headline = getEl('headline');

// Rotating headlines
function renderHeadline(phrase) {
  headline.classList.remove('leaving');
  headline.replaceChildren(
    ...phrase.split(' ').flatMap((word, i) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.style.setProperty('--i', i);
      span.textContent = word;
      return [span, ' '];
    }),
  );
}

setInterval(() => {
  if (
    document.hidden ||
    root.classList.contains('reduced-motion') ||
    getEl('login').hidden ||
    innerWidth <= 760
  )
    return;
  headline.classList.add('leaving');
  setTimeout(() => {
    headlineIndex = (headlineIndex + 1) % t('headlines').length;
    renderHeadline(t('headlines')[headlineIndex]);
  }, 750);
}, 4500);

showScreen(hasSession());
applyLanguage();
