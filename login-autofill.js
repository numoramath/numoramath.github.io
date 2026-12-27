/* Browsers fill saved emails and passwords into the log in box by themselves, so the last person's
   account showed after logging out. The boxes now stay empty until someone clicks or types in one.
   After that the browser can still offer its saved passwords. Used by index.html and ai.html. */
(() => {
  const FIELDS = '.cl-modalBackdrop input:is([name="identifier"], [name="password"])';
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  const locked = new Set(), opened = new WeakSet();

  function filledByBrowser(input) {
    try { return input.matches(':autofill'); } catch { return input.matches(':-webkit-autofill'); }
  }
  function unlock() {
    locked.forEach(input => { input.readOnly = false; opened.add(input); });
    locked.clear();
  }
  function guard() {
    locked.forEach(input => { if (!input.isConnected) locked.delete(input); });
    document.querySelectorAll(FIELDS).forEach(input => {
      if (opened.has(input)) return;
      // Browsers don't fill boxes that are read only.
      input.readOnly = true;
      locked.add(input);
      if (input.value || filledByBrowser(input)) {
        setValue.call(input, '');
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }

  new MutationObserver(guard).observe(document.body, { childList: true, subtree: true });
  // Some browsers fill a little later, without changing the page.
  setInterval(() => { if (locked.size) guard(); }, 300);
  // These run before the click or key reaches the box, so nothing typed is lost.
  window.addEventListener('pointerdown', event => { if (locked.has(event.target)) unlock(); }, true);
  window.addEventListener('keydown', event => { if (locked.has(event.target) && !['Tab', 'Shift', 'Escape'].includes(event.key)) unlock(); }, true);
})();
