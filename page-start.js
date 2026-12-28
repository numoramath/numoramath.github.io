/* Runs first on the main page and the Numora AI page. It is a file, not a script inside the page, because the
   Content-Security-Policy at the top of both pages blocks every script that is written inside the page. */
// Guests keep everything in sessionStorage, so nothing is left behind.
if (!/ai\.html$/.test(location.pathname) && new URLSearchParams(location.search).get('numoraGuest') === '1') {
  window.numoraGuestMode = true;
  try {
    const guestStorage = window.sessionStorage;
    guestStorage.clear();
    Object.defineProperty(window, 'localStorage', { configurable: true, value: guestStorage });
    if (window.localStorage !== guestStorage) throw new Error('Guest storage could not be isolated.');
  } catch (error) {
    location.replace(new URL('guest.html', location.href).href);
  }
}

// Another website must not show Numora inside itself, because it could trick people into pressing things.
if (window.top !== window.self) {
  let ours = false;
  try { ours = window.top.location.origin === location.origin; } catch {}
  if (!ours) {
    document.documentElement.style.display = 'none';
    document.addEventListener('DOMContentLoaded', () => {
      document.body.innerHTML = '<p style="font:600 18px sans-serif;padding:30px;text-align:center"><a target="_blank" rel="noopener">Open Numora</a></p>';
      document.body.querySelector('a').href = location.origin + location.pathname;
      document.documentElement.style.display = '';
    });
  }
}

window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
window.gtag('js', new Date());
window.gtag('config', 'G-M1DTJTEPM5');
(() => {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-M1DTJTEPM5';
  document.head.appendChild(script);
})();
