const DATA_LAYER_NAME = 'dataLayer';

function pushDataLayer(eventName, payload = {}) {
  if (!window[DATA_LAYER_NAME]) {
    window[DATA_LAYER_NAME] = [];
  }
  window[DATA_LAYER_NAME].push({ event: eventName, ...payload });
}

export function trackEvent(eventName, payload = {}) {
  try {
    pushDataLayer(eventName, payload);

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }

    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, payload);
    }
  } catch (_error) {
    // No-op to avoid breaking UX if analytics providers are absent.
  }
}

export function trackWhatsAppClick(source) {
  trackEvent('whatsapp_click', { source });
}
