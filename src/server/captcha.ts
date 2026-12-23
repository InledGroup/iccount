/**
 * Cloudflare Turnstile + "pase" de captcha.
 *
 * El captcha se resuelve una vez, al identificar el email. El servidor emite
 * entonces un JWT de 10 minutos ligado a ese email (blind index) que login y
 * registro exigen. Así el captcha no se puede saltar llamando directamente a
 * /api/auth/login o /api/auth/register.
 */

import { CAPTCHA_AUDIENCE, signJwt, verifyJwt } from './jwt';

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const PASS_TTL_SECONDS = 10 * 60;

/** Turnstile necesita clave de sitio (pública) y secreto. Sin ellas se rechaza todo. */
export function captchaConfigured(env: Env): boolean {
  return Boolean(env.TURNSTILE_SECRET && env.TURNSTILE_SITE_KEY);
}

export async function verifyTurnstile(
  env: Env,
  token: unknown,
  remoteIp: string | undefined,
): Promise<boolean> {
  if (typeof token !== 'string' || token.length === 0 || token.length > 4096) return false;

  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET ?? '', response: token });
  if (remoteIp) body.set('remoteip', remoteIp);

  try {
    const response = await fetch(SITEVERIFY_URL, { method: 'POST', body });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

export function issueCaptchaPass(env: Env, blindIndex: string): Promise<string> {
  return signJwt(env, {
    audience: CAPTCHA_AUDIENCE,
    subject: blindIndex,
    expiresInSeconds: PASS_TTL_SECONDS,
  });
}

export async function passIsValid(env: Env, pass: unknown, blindIndex: string): Promise<boolean> {
  if (typeof pass !== 'string' || pass.length === 0 || pass.length > 4096) return false;
  const payload = await verifyJwt(env, pass, CAPTCHA_AUDIENCE);
  return payload?.sub === blindIndex;
}
