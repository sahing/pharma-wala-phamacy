/**
 * Pharmawala Pharmacy — Central Business Configuration
 * Edit values here to update phone numbers, emails, timings, clinic URL,
 * free delivery threshold, and licence placeholders across the entire website.
 */

export const CONFIG = {
  BRAND_NAME: 'Pharmawala Pharmacy',
  CLINIC_NAME: 'Pharmawala Polyclinic',
  DOMAIN: 'pharmawalapharmacy.com',
  PHONE_DISPLAY: '+91 82820 82425',
  PHONE_RAW: '8282082425',
  WHATSAPP_NUMBER: '918282082425',
  PHARMACY_EMAIL: 'pharmawalapharmacy@gmail.com',
  POLYCLINIC_EMAIL: 'pharmawalapolyclinic@gmail.com',
  ADDRESS: 'Uttar Khodarbazar, Baruipur-Kalyanpur Road, Baruipur, Kolkata-700144',
  PINCODE: '700144',
  CITY: 'Baruipur, Kolkata',

  // Change CLINIC_URL to an external domain (e.g. 'https://clinic.pharmawalapharmacy.com')
  // whenever the polyclinic gets its own standalone website.
  CLINIC_URL: 'clinic.html',

  // Commerce Settings
  FREE_DELIVERY_THRESHOLD: 499,
  DELIVERY_FEE: 35,
  ITEMS_PER_PAGE: 24,
  CURRENCY_SYMBOL: '₹',
  API_ENDPOINT: 'api/save-enquiry.php',

  // Store & Clinic Placeholders (replace before going live)
  STORE_TIMINGS: 'Open Daily: 8:00 AM – 10:30 PM',
  CLINIC_TIMINGS: 'Mon–Sat: 9:00 AM – 8:30 PM · Sun: 9:30 AM – 2:00 PM',
  DRUG_LICENCE_NO: 'WB/24PGS(S)/RET/20B & 21B — [Add Official Licence No.]',
  PHARMACIST_REG: 'Registered Pharmacist — WBPC Reg. No. [Add Reg. No.]',

  MAP_EMBED_URL:
    'https://maps.google.com/maps?q=Uttar+Khodarbazar,+Baruipur-Kalyanpur+Road,+Baruipur,+Kolkata-700144&t=&z=15&ie=UTF8&iwloc=&output=embed',
  MAP_DIRECTIONS_URL:
    'https://www.google.com/maps/search/?api=1&query=Uttar+Khodarbazar,+Baruipur-Kalyanpur+Road,+Baruipur,+Kolkata-700144',
  FACEBOOK_URL: 'https://www.facebook.com/share/1HeJfxyJVo/',
  YOUTUBE_URL: 'https://youtube.com/@pharmawalapharmacy?si=iKQxrEK9-AEJ7K0A',
  INSTAGRAM_URL: 'https://www.instagram.com/pharmawalapharmacy?gwpx=ZHlhYXBpM3AzdTg=',
  CLINIC_FACEBOOK_URL: 'https://www.facebook.com/share/1FX3C1nzwP/',
  CLINIC_YOUTUBE_URL: 'https://youtube.com/@pharmawalapolyclinic?si=PX4hsDjg1VXqvEl1',
  CLINIC_INSTAGRAM_URL: 'https://www.instagram.com/pharmawalaclinic?dmpr=MTJwNWlmZDMzdzRtZw==',
};

/**
 * Computes relative root prefix so links and assets resolve cleanly
 * both from root pages (index.html) and nested folders (/policies/privacy.html).
 */
export function getBasePath() {
  if (typeof window === 'undefined') return '';
  const path = window.location.pathname || '';
  return path.includes('/policies/') ? '../' : '';
}

export function resolveHref(relativePath) {
  if (!relativePath) return '#';
  if (/^(https?:|mailto:|tel:|#)/i.test(relativePath)) {
    return relativePath;
  }
  return `${getBasePath()}${relativePath.replace(/^\//, '')}`;
}

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message || '');
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}${encoded ? `?text=${encoded}` : ''}`;
}

export function buildTelUrl() {
  return `tel:+91${CONFIG.PHONE_RAW}`;
}

export function buildMailtoUrl(email, subject, body) {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ''}`;
}

export function buildProductWhatsAppUrl(product) {
  if (!product) {
    return buildWhatsAppUrl(`Hello ${CONFIG.BRAND_NAME}, I would like to enquire about medicines.`);
  }
  const pack = product.pack_size ? ` (${product.pack_size})` : '';
  const priceText = product.price ? ` — ${CONFIG.CURRENCY_SYMBOL}${Number(product.price).toLocaleString('en-IN')}` : '';
  const action = product.in_stock === false
    ? 'is this currently back in stock or available on request?'
    : 'please confirm availability for home delivery / store pickup.';
  const rxNote = product.prescription_required ? ' (I have a valid prescription ready.)' : '';
  return buildWhatsAppUrl(
    `Hello ${CONFIG.BRAND_NAME}, I would like to order ${product.name}${pack}${priceText} — ${action}${rxNote}`
  );
}

/**
 * Checks if the pharmacy is open during daily store hours (8:00 AM – 10:30 PM IST).
 */
export function isStoreOpenNow(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const minutes = hour * 60 + minute;
    return minutes >= 8 * 60 && minutes <= 22 * 60 + 30;
  } catch {
    const minutes = date.getHours() * 60 + date.getMinutes();
    return minutes >= 8 * 60 && minutes <= 22 * 60 + 30;
  }
}

/**
 * Resolves the AJAX endpoint URL cleanly across HTTP hosting, Vite dev, and file:// opens.
 */
export function resolveApiUrl(endpoint = CONFIG.API_ENDPOINT) {
  if (typeof window !== 'undefined' && window.location?.protocol === 'file:') {
    return `http://localhost/pharma-wala-phamacy/${endpoint.replace(/^\//, '')}`;
  }
  return resolveHref(endpoint);
}

/**
 * Sends form submission payload to PHP + MySQL backend via AJAX (`fetch`).
 * Returns `{ ok: boolean, id?: number, error?: string }`.
 */
export async function submitEnquiryAjax(payload) {
  const bodyPayload = {
    ...payload,
    page_url: typeof window !== 'undefined' ? window.location.pathname || '' : '',
  };

  try {
    const response = await fetch(resolveApiUrl(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify(bodyPayload),
      keepalive: true,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.ok === false) {
      return {
        ok: false,
        status: response.status,
        error: result.error || `Request failed (${response.status})`,
      };
    }
    return result;
  } catch (err) {
    return {
      ok: false,
      error: err?.message || 'Unable to reach database server.',
    };
  }
}
