/**
 * Valida una ruta de retorno (`?next=`) y devuelve siempre una ruta del mismo
 * origen. Rechaza `//host`, `/\host` (los navegadores tratan `\` como `/`),
 * caracteres de control y cualquier cosa que no empiece por una sola `/`.
 */
export function safeNext(value: string | null | undefined, fallback: string): string {
  if (!value || value.length > 2048) return fallback;
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return fallback;
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f\\]/.test(value)) return fallback;

  try {
    const parsed = new URL(value, 'https://placeholder.invalid');
    if (parsed.origin !== 'https://placeholder.invalid') return fallback;
  } catch {
    return fallback;
  }
  return value;
}
