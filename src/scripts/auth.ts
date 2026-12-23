import { createRegistrationMaterial, deriveKeys, isCryptoAvailable } from '../lib/crypto-client.js';
import { localeFromDocument, t, type MessageKey } from '../i18n';
import { safeNext } from '../lib/safe-next';

const locale = localeFromDocument();

type Mode = 'email' | 'login' | 'register';

interface TurnstileApi {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      language?: string;
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ): string;
  reset(widgetId?: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const form = document.getElementById('auth-form') as HTMLFormElement;
const title = document.getElementById('auth-title') as HTMLElement;
const subtitle = document.getElementById('auth-subtitle') as HTMLElement;
const emailField = document.getElementById('email-field') as HTMLElement;
const emailInput = document.getElementById('email') as HTMLInputElement;
const identity = document.getElementById('identity') as HTMLElement;
const identityEmail = document.getElementById('identity-email') as HTMLElement;
const stepLogin = document.getElementById('step-login') as HTMLElement;
const stepRegister = document.getElementById('step-register') as HTMLElement;
const captchaBox = document.getElementById('captcha') as HTMLElement;
const errorBox = document.getElementById('form-error') as HTMLElement;
const status = document.getElementById('status') as HTMLElement;
const submit = document.getElementById('submit') as HTMLButtonElement;

const siteKey = form.dataset.sitekey ?? '';
const next = form.dataset.next ?? '';

let mode: Mode = 'email';
let email = '';
let pass = '';
let kdf: { kdfSalt: string; kdfIterations: number } | null = null;
let captchaToken = '';
let widgetId: string | undefined;

function showError(message: string): void {
  errorBox.textContent = message;
  errorBox.hidden = false;
}

function setBusy(message: MessageKey | null): void {
  submit.disabled = message !== null;
  status.hidden = message === null;
  if (message) status.textContent = t(locale, message);
}

// --- Turnstile -------------------------------------------------------------

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('turnstile'));
    document.head.appendChild(script);
  });
}

async function initCaptcha(): Promise<void> {
  if (!siteKey) {
    showError(t(locale, 'auth.unavailable'));
    submit.disabled = true;
    return;
  }
  try {
    await loadTurnstile();
    widgetId = window.turnstile!.render(captchaBox, {
      sitekey: siteKey,
      language: locale,
      callback: (token) => {
        captchaToken = token;
        errorBox.hidden = true;
      },
      'expired-callback': () => {
        captchaToken = '';
      },
      'error-callback': () => {
        captchaToken = '';
        showError(t(locale, 'auth.captchaFailed'));
      },
    });
  } catch {
    showError(t(locale, 'auth.captchaFailed'));
  }
}

function resetCaptcha(): void {
  captchaToken = '';
  if (widgetId !== undefined) window.turnstile?.reset(widgetId);
}

// --- Pasos -----------------------------------------------------------------

function goTo(next: Mode): void {
  mode = next;
  errorBox.hidden = true;
  status.hidden = true;
  submit.disabled = false;

  const isEmail = next === 'email';
  emailField.hidden = !isEmail;
  identity.hidden = isEmail;
  identity.style.display = isEmail ? 'none' : 'flex';
  stepLogin.hidden = next !== 'login';
  stepRegister.hidden = next !== 'register';
  captchaBox.hidden = !isEmail;

  if (isEmail) {
    title.textContent = t(locale, 'auth.title');
    subtitle.textContent = t(locale, 'auth.subtitle');
    submit.textContent = t(locale, 'auth.continue');
    emailInput.focus();
  } else if (next === 'login') {
    title.textContent = t(locale, 'auth.passwordTitle');
    subtitle.textContent = '';
    submit.textContent = t(locale, 'login.submit');
    (document.getElementById('password') as HTMLInputElement).focus();
  } else {
    title.textContent = t(locale, 'auth.createTitle');
    subtitle.textContent = '';
    submit.textContent = t(locale, 'register.submit');
    (document.getElementById('name') as HTMLInputElement).focus();
  }
}

function restart(message?: MessageKey): void {
  pass = '';
  kdf = null;
  resetCaptcha();
  goTo('email');
  if (message) showError(t(locale, message));
}

document.getElementById('change-email')?.addEventListener('click', () => restart());

function value(id: string): string {
  return (document.getElementById(id) as HTMLInputElement).value;
}

function destination(fallback: string): string {
  return safeNext(next || null, fallback);
}

async function identify(): Promise<void> {
  email = emailInput.value.trim();
  if (!email.includes('@')) return showError(t(locale, 'register.errorEmail'));
  if (!captchaToken) return showError(t(locale, 'auth.captchaWait'));

  setBusy('auth.checking');
  try {
    const response = await fetch('/api/auth/identify', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, captcha: captchaToken }),
    });

    if (response.status === 429) throw new Error(t(locale, 'rate.limited'));
    if (response.status === 403) {
      resetCaptcha();
      throw new Error(t(locale, 'auth.captchaFailed'));
    }
    if (response.status === 503) throw new Error(t(locale, 'auth.unavailable'));
    if (!response.ok) throw new Error(t(locale, 'login.errorGeneric'));

    const data = (await response.json()) as {
      exists: boolean;
      pass: string;
      kdfSalt?: string;
      kdfIterations?: number;
    };
    pass = data.pass;
    captchaToken = '';
    identityEmail.textContent = email;

    if (data.exists && data.kdfSalt && data.kdfIterations) {
      kdf = { kdfSalt: data.kdfSalt, kdfIterations: data.kdfIterations };
      goTo('login');
    } else {
      goTo('register');
    }
  } catch (error) {
    showError(error instanceof Error ? error.message : t(locale, 'login.errorGeneric'));
    setBusy(null);
  }
}

async function login(): Promise<void> {
  const password = value('password');
  if (!password) return showError(t(locale, 'login.errorMissing'));
  if (!kdf) return restart();

  setBusy('login.status');
  try {
    const { authKey } = await deriveKeys({
      password,
      salt: kdf.kdfSalt,
      iterations: kdf.kdfIterations,
    });
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, authKey, pass }),
    });

    if (response.status === 429) throw new Error(t(locale, 'rate.limited'));
    if (response.status === 403) return restart('auth.captchaExpired');
    if (!response.ok) throw new Error(t(locale, 'login.errorInvalid'));

    window.location.href = destination('/account');
  } catch (error) {
    showError(error instanceof Error ? error.message : t(locale, 'login.errorGeneric'));
    setBusy(null);
  }
}

async function register(): Promise<void> {
  const name = value('name').trim();
  const password = value('new-password');
  if (password.length < 10) return showError(t(locale, 'register.errorPassword'));
  if (password !== value('password-confirm')) return showError(t(locale, 'register.errorMismatch'));

  setBusy('register.status');
  try {
    const { payload, recoveryKeyText } = await createRegistrationMaterial({
      email,
      password,
      name,
      emailRecoverable: (document.getElementById('recoverable') as HTMLInputElement).checked,
    });

    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...payload, pass }),
    });

    if (response.status === 429) throw new Error(t(locale, 'rate.limited'));
    if (response.status === 403) return restart('auth.captchaExpired');
    if (response.status === 409) {
      restart();
      return showError(t(locale, 'register.errorTaken'));
    }
    if (!response.ok) throw new Error(t(locale, 'register.errorGeneric'));

    // La clave de recuperación se muestra una sola vez, en "Mi cuenta".
    sessionStorage.setItem('iccount:recoveryKey', recoveryKeyText);
    window.location.href = destination('/account?welcome=1');
  } catch (error) {
    showError(error instanceof Error ? error.message : t(locale, 'register.errorGeneric'));
    setBusy(null);
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  if (mode === 'email') void identify();
  else if (mode === 'login') void login();
  else void register();
});

if (!isCryptoAvailable()) {
  showError(t(locale, 'login.errorGeneric'));
  submit.disabled = true;
} else {
  goTo('email');
  void initCaptcha();
}
