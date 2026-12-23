/** `inled.es` y cualquiera de sus subdominios, solo por HTTPS. */
export function isInledUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    return url.hostname === 'inled.es' || url.hostname.endsWith('.inled.es');
  } catch {
    return false;
  }
}
