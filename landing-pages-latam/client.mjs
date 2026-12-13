const query = new URLSearchParams(location.search);
const trackingKeys = /^(utm_[a-z0-9_]+|fbclid|gclid|src|sck)$/i;

for (const link of document.querySelectorAll('[data-checkout], [data-continue]')) {
  const destination = new URL(link.href);
  for (const [key, value] of query) {
    if (link.hasAttribute('data-continue') || trackingKeys.test(key)) {
      if (!destination.searchParams.has(key)) destination.searchParams.set(key, value);
    }
  }
  link.href = destination.href;
}

const pixel = document.body.dataset.pixel;
if (pixel) {
  const fbq = (...args) => fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  window.fbq = window._fbq = fbq;
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.append(script);
  fbq('init', pixel);
  fbq('track', 'PageView');
  document.addEventListener('click', event => {
    if (event.target.closest('[data-initiate]')) fbq('track', 'InitiateCheckout');
  });
}

const promo = document.querySelector('[data-promo]');
const end = Date.parse(document.body.dataset.promotionEnd);
if (promo && end > Date.now()) {
  const clock = promo.querySelector('[data-clock]');
  const tick = () => {
    const seconds = Math.ceil((end - Date.now()) / 1000);
    if (seconds <= 0) {
      promo.hidden = true;
      return;
    }
    const pad = value => String(value).padStart(2, '0');
    clock.textContent = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(pad).join(':');
    promo.hidden = false;
    setTimeout(tick, 1000);
  };
  tick();
}

const mount = document.querySelector('#hotmart-sales-funnel');
if (mount && query.size) {
  const fallback = document.querySelector('[data-fallback]');
  const timer = setTimeout(() => {
    if (!mount.children.length) fallback.hidden = false;
  }, 9000);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';
  script.onload = () => {
    try {
      window.checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel');
    } catch {
      clearTimeout(timer);
      fallback.hidden = false;
    }
  };
  script.onerror = () => {
    clearTimeout(timer);
    fallback.hidden = false;
  };
  document.head.append(script);
} else if (mount) {
  document.querySelector('[data-fallback]').hidden = false;
}
