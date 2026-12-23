/**
 * Selector de idioma: guarda la elección en una cookie y vuelve a la página
 * de origen. Funciona sin JavaScript (es un simple enlace).
 */

import { Hono } from 'hono';
import { LANG_COOKIE, LANG_COOKIE_MAX_AGE, isLocale } from '../../i18n';
import { safeNext } from '../../lib/safe-next';
import { NO_STORE } from '../http';
import type { AppEnv } from '../types';

const lang = new Hono<AppEnv>();

lang.get('/:code', (c) => {
  const code = c.req.param('code');
  const destination = safeNext(c.req.query('next'), '/');

  if (!isLocale(code)) return c.redirect(destination, 302);

  c.header(
    'set-cookie',
    `${LANG_COOKIE}=${code}; Path=/; Max-Age=${LANG_COOKIE_MAX_AGE}; Secure; SameSite=Lax`,
  );
  for (const [name, value] of Object.entries(NO_STORE)) c.header(name, value);
  return c.redirect(destination, 302);
});

export default lang;
