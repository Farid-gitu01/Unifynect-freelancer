const DEFAULT_PUBLIC_API_URL = import.meta.env?.DEV
  ? 'http://localhost:5000/api/v1/public/leads'
  : 'https://unifynect-agency-platform.onrender.com/api/v1/public/leads';

const PUBLIC_API_URL = (import.meta.env?.VITE_PUBLIC_API_URL || DEFAULT_PUBLIC_API_URL).replace(
  /\/+$/,
  ''
);

function mapErrorMessage(status, payload) {
  if (status === 400) {
    const details = Array.isArray(payload?.error?.details)
      ? payload.error.details.map((d) => d.message).filter(Boolean)
      : [];
    return details.length > 0
      ? details.join(' ')
      : 'Please check your inquiry details and try again.';
  }
  if (status === 409) {
    return 'You already submitted an inquiry for this service recently. Please wait 15 minutes before trying again.';
  }
  if (status === 429) {
    return 'Too many inquiries submitted from your connection. Please wait 15 minutes and try again.';
  }
  if (status >= 500) {
    return 'Our server is temporarily unavailable. Please try again in a moment.';
  }
  return 'Unable to submit your inquiry right now. Please try again.';
}

/**
 * Submits an anonymous project inquiry to the Unifynect Platform public Lead API.
 * Uses credentials: 'omit' so no cookies or privileged headers are ever sent.
 */
export async function submitPublicInquiry(formValues) {
  const payload = {
    fullName: String(formValues.fullName || '').trim(),
    email: String(formValues.email || '').trim(),
    companyName: String(formValues.companyName || '').trim(),
    serviceInterest: String(formValues.serviceInterest || '').trim(),
    projectScope: String(formValues.projectScope || '').trim(),
    phone: String(formValues.phone || '').trim(),
    website: String(formValues.website || '').trim(),
  };

  let response;
  try {
    response = await fetch(PUBLIC_API_URL, {
      method: 'POST',
      credentials: 'omit',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    const err = new Error(
      'Unable to reach the server. Please check your internet connection and try again.'
    );
    err.status = 0;
    err.code = 'NETWORK_ERROR';
    throw err;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const err = new Error(mapErrorMessage(response.status, data));
    err.status = response.status;
    err.code = data?.error?.code || 'REQUEST_FAILED';
    throw err;
  }

  // Confirm documented success contract (201 created or 202 honeypot)
  if (
    (response.status !== 201 && response.status !== 202) ||
    data?.success !== true ||
    data?.data?.received !== true
  ) {
    const err = new Error('Unexpected response from the server. Please try again.');
    err.status = response.status;
    err.code = 'UNEXPECTED_RESPONSE';
    throw err;
  }

  return data.data;
}

export { PUBLIC_API_URL };
