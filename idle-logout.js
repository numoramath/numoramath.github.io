/* "Log me out when I'm away" (Settings, Keep my account safe). Used by the main page and the Numora AI page.
   The last time someone did something is kept in localStorage, so it still counts when the page was closed or
   the computer was asleep, and every open Numora tab shares it. */
(() => {
  const LAST = 'numoraLastActive', NOTE = 'numoraIdleNote';
  const es = () => localStorage.getItem('numoraLanguage') === 'es';
  const limit = () => (Number(localStorage.getItem('numoraAutoLogoutMinutes')) || 0) * 60000;
  const loggedIn = () => Boolean((localStorage.getItem('numoraActiveEmail') || '').trim());
  const last = () => Number(localStorage.getItem(LAST)) || 0;
  const left = () => limit() - (Date.now() - last());
  const watching = () => limit() > 0 && loggedIn();
  let box = null, leaving = false, wrote = 0;

  function record(force) {
    if (!force && Date.now() - wrote < 3000) return;
    wrote = Date.now();
    try { localStorage.setItem(LAST, String(wrote)); } catch {}
  }

  function show(title, text, button, press) {
    if (!box) {
      box = document.createElement('dialog');
      box.id = 'numora-idle-box';
      box.setAttribute('aria-labelledby', 'numora-idle-title');
      box.style.cssText = 'width:min(400px,calc(100vw - 32px));box-sizing:border-box;padding:26px 24px;border:0;border-radius:18px;background:#fff;color:#192433;font:500 16px/1.5 "DM Sans",sans-serif;text-align:center;box-shadow:0 24px 70px rgba(10,20,40,.4)';
      box.innerHTML = '<style>#numora-idle-box::backdrop{background:rgba(15,25,45,.6)}#numora-idle-box.locked::backdrop{background:#e8eef8}</style><div style="font-size:40px;line-height:1.2" aria-hidden="true">🔒</div><h2 id="numora-idle-title" style="margin:8px 0;font-size:22px;color:#192433"></h2><p style="margin:0 0 18px;color:#46536a"></p><button type="button" style="min-height:46px;padding:11px 18px;border:0;border-radius:12px;background:#2563eb;color:#fff;font:700 15px DM Sans,sans-serif;cursor:pointer"></button>';
      box.addEventListener('cancel', event => { event.preventDefault(); if (!leaving) stay(); });
      // Browsers can close a window on the second Esc. This one stays until it is done.
      box.addEventListener('close', () => { if (box && box.isConnected) box.showModal(); });
      document.body.append(box);
      box.showModal();
    }
    box.classList.toggle('locked', leaving);
    box.querySelector('h2').textContent = title;
    box.querySelector('p').textContent = text;
    const action = box.querySelector('button');
    action.style.display = button ? '' : 'none';
    action.textContent = button || '';
    action.onclick = press || null;
  }
  function hide() { box?.remove(); box = null; }
  function stay() {
    // Too late: the time ran out while the computer was asleep.
    if (left() <= 0) return leave();
    record(true);
    hide();
  }

  // Hides the page right away, then logs out as soon as Clerk has loaded.
  function leave(reason) {
    if (leaving) return;
    leaving = true;
    const title = es() ? 'Cerrando tu sesión' : 'Logging you out';
    show(title, reason || (es() ? 'Estuviste fuera un rato, así que Numora protege tu cuenta.' : 'You were away for a while, so Numora is keeping your account safe.'));
    const started = Date.now();
    let pressed = false;
    const timer = setInterval(() => {
      if (!loggedIn()) { clearInterval(timer); leaving = window.numoraAutoLoggingOut = false; hide(); setTimeout(showNote, 1500); return; } // The main page reloads first, and shows the note then.
      const exit = document.querySelector('.logout-btn:not(.hidden), #signoutBtn:not(.hidden)');
      if (!pressed && exit && ['ready', 'failed'].includes(window.numoraClerkState)) {
        pressed = true;
        window.numoraAutoLoggingOut = true;
        exit.click();
        // The log out button empties sessionStorage, so this goes after it.
        if (!reason) try { sessionStorage.setItem(NOTE, '1'); } catch {}
      }
      if (Date.now() - started > 25000) {
        clearInterval(timer);
        show(es() ? 'Numora está bloqueada' : 'Numora is locked', es() ? 'No se pudo cerrar la sesión. Revisa tu internet e inténtalo otra vez.' : 'Logging out didn’t work. Check your internet and try again.', es() ? 'Intentar otra vez' : 'Try again', () => location.reload());
      }
    }, 300);
  }

  window.numoraSafeLogOut = leave;

  function check() {
    if (leaving) return;
    if (!watching()) return hide();
    const ms = left();
    if (ms <= 0) return leave();
    if (ms > 60000) return hide();
    const seconds = Math.ceil(ms / 1000);
    show(es() ? '¿Sigues ahí?' : 'Are you still there?', es() ? `Numora cerrará tu sesión en ${seconds} segundos.` : `Numora will log you out in ${seconds} seconds.`, es() ? 'Sigo aquí' : 'I’m still here', stay);
  }

  let spot = '';
  function active(event) {
    if (event.type === 'mousemove') {
      // Browsers also send this when the page moves under a mouse nobody is touching.
      const now = `${event.screenX},${event.screenY}`, moved = spot && spot !== now;
      spot = now;
      if (!moved) return;
    }
    if (leaving || box) return;
    if (watching() && left() <= 0) return leave();
    record();
  }
  ['pointerdown', 'keydown', 'mousemove', 'touchstart', 'wheel'].forEach(type => document.addEventListener(type, active, { passive: true, capture: true }));

  // Says why, once, after logging out.
  function showNote() {
    try {
      if (sessionStorage.getItem(NOTE) && !loggedIn()) {
        const note = document.createElement('div');
        note.setAttribute('role', 'status');
        note.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;padding:11px 16px;border-radius:12px;background:#192433;color:#fff;font:600 14px/1.4 "DM Sans",sans-serif;text-align:center;pointer-events:none';
        note.textContent = es() ? '🔒 Cerramos tu sesión porque estuviste fuera un rato.' : '🔒 We logged you out because you were away for a while.';
        document.body.append(note);
        setTimeout(() => note.remove(), 9000);
      }
      sessionStorage.removeItem(NOTE);
    } catch {}
  }

  function start() {
    showNote();
    if (watching() && last() && left() <= 0) leave(); else record(true);
    setInterval(check, 1000);
    document.addEventListener('visibilitychange', check);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
