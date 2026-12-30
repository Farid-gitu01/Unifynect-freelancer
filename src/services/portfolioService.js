const DEFAULT_PORTFOLIO_API_URL = import.meta.env?.DEV
  ? 'http://localhost:5000/api/v1/public/portfolio'
  : 'https://unifynect-agency-platform.onrender.com/api/v1/public/portfolio';

function resolvePortfolioApiUrl() {
  const explicit = (import.meta.env?.VITE_PUBLIC_PORTFOLIO_API_URL || '').trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const leadsUrl = (import.meta.env?.VITE_PUBLIC_API_URL || '').trim();
  if (leadsUrl && /\/public\/leads\/?$/.test(leadsUrl)) {
    return leadsUrl.replace(/\/public\/leads\/?$/, '/public/portfolio');
  }

  return DEFAULT_PORTFOLIO_API_URL;
}

export const PUBLIC_PORTFOLIO_API_URL = resolvePortfolioApiUrl();

export function getSafeHttpUrl(value) {
  if (!value || typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

export function getSafeGithubUrl(value) {
  const safe = getSafeHttpUrl(value);
  if (!safe) return '';
  try {
    const host = new URL(safe).hostname.toLowerCase();
    return host === 'github.com' || host === 'www.github.com' ? safe : '';
  } catch {
    return '';
  }
}

/**
 * Fetches approved, published portfolio projects from the public read-only API.
 * Uses credentials: 'omit' and cache: 'no-cache' (ETag revalidation) so Admin
 * publish, edit, unpublish, and delete changes appear without redeployment.
 */
export async function fetchPublicPortfolio({ signal } = {}) {
  let response;
  try {
    response = await fetch(PUBLIC_PORTFOLIO_API_URL, {
      method: 'GET',
      credentials: 'omit',
      cache: 'no-cache',
      headers: {
        Accept: 'application/json',
      },
      signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    const netErr = new Error('Unable to load portfolio projects right now. Please try again.');
    netErr.status = 0;
    netErr.code = 'NETWORK_ERROR';
    throw netErr;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const apiErr = new Error('Unable to load portfolio projects right now. Please try again later.');
    apiErr.status = response.status;
    apiErr.code = data?.error?.code || 'REQUEST_FAILED';
    throw apiErr;
  }

  if (data?.success !== true || !Array.isArray(data?.data)) {
    const shapeErr = new Error('Unexpected response while loading portfolio projects.');
    shapeErr.status = response.status;
    shapeErr.code = 'UNEXPECTED_RESPONSE';
    throw shapeErr;
  }

  return data.data;
}
