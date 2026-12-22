// Every internal link goes through u(), so the site works both at jahwarhar.com/
// and inside the hidden preview folder /astro-preview/.
export const B = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => B + String(p).replace(/^\//, '');
