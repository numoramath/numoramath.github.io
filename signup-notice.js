/* One email has one account. When someone signs up with Google or Microsoft and that email already has an
   account, Clerk logs them in to it without a word. This tells them what happened.
   Used by the main page (clerk-auth.js) and the Numora AI page (ai-clerk.js). */
(() => {
  const KEY = 'numoraTryingSignUp';
  const note = on => { try { if (on) sessionStorage.setItem(KEY, String(Date.now())); else sessionStorage.removeItem(KEY); } catch {} };

  // Remember which Clerk box the last click was in, because Google opens another page before coming back.
  document.addEventListener('click', event => {
    const box = event.target.closest?.('.cl-signUp-root, .cl-signIn-root');
    if (box) note(box.matches('.cl-signUp-root'));
  }, true);

  // Call this when someone is logged in. otherEmail logs out and opens Sign up again.
  window.numoraSignUpNotice = (user, otherEmail) => {
    let tried = 0;
    try { tried = Number(sessionStorage.getItem(KEY)) || 0; } catch {}
    note(false);
    const made = user?.createdAt ? +new Date(user.createdAt) : NaN;
    // An account made more than a minute before the sign up click was already there.
    if (!tried || Date.now() - tried > 30 * 60000 || !(made < tried - 60000)) return false;
    const es = localStorage.getItem('numoraLanguage') === 'es';
    document.querySelector('#numora-signup-notice')?.remove();
    const box = document.createElement('dialog');
    box.id = 'numora-signup-notice';
    box.setAttribute('aria-labelledby', 'numora-signup-notice-title');
    box.style.cssText = 'width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:26px 24px;border:0;border-radius:18px;background:#fff;color:#192433;font:500 16px/1.5 "DM Sans",sans-serif;text-align:center;box-shadow:0 24px 70px rgba(10,20,40,.4)';
    const button = 'min-height:46px;padding:11px 18px;border-radius:12px;font:700 15px DM Sans,sans-serif;cursor:pointer;';
    box.innerHTML = `<div style="font-size:40px;line-height:1.2" aria-hidden="true">👋</div>
      <h2 id="numora-signup-notice-title" style="margin:8px 0;font-size:22px;color:#192433">${es ? 'Ya tienes una cuenta' : 'You already have an account'}</h2>
      <p style="margin:0 0 20px;color:#46536a">${es ? 'Este correo ya tiene una cuenta de Numora, así que entraste en ella. No se creó una cuenta nueva.' : 'This email already has a Numora account, so we logged you in to it. No new account was made.'}</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"><button type="button" value="ok" style="${button}border:0;background:#2563eb;color:#fff">${es ? 'Usar mi cuenta' : 'Use my account'}</button><button type="button" value="other" style="${button}border:1px solid #c9d3e3;background:#fff;color:#192433">${es ? 'Usar otro correo' : 'Use a different email'}</button></div>`;
    box.addEventListener('click', event => {
      const choice = event.target.closest('button')?.value;
      if (!choice) return;
      box.close();
      if (choice === 'other') otherEmail?.();
    });
    box.addEventListener('close', () => box.remove());
    document.body.append(box);
    box.showModal();
    return true;
  };
})();
