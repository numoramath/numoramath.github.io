/* One email has one account. When someone signs up with Google or Microsoft and that email already has an
   account, Clerk logs them in to it without a word. Signing up should never do that, so the page logs them
   out again and asks what they want to do.
   Used by the main page (clerk-auth.js) and the Numora AI page (ai-clerk.js). */
(() => {
  const TRYING = 'numoraTryingSignUp', USED = 'numoraSignUpUsedEmail';
  const get = key => { try { return Number(sessionStorage.getItem(key)) || 0; } catch { return 0; } };
  const set = (key, on) => { try { if (on) sessionStorage.setItem(key, String(Date.now())); else sessionStorage.removeItem(key); } catch {} };

  // Remember which Clerk box the last click was in, because Google opens another page before coming back.
  document.addEventListener('click', event => {
    const box = event.target.closest?.('.cl-signUp-root, .cl-signIn-root');
    if (box) set(TRYING, box.matches('.cl-signUp-root'));
  }, true);

  // True when this person pressed Sign up but Clerk logged them in to an account that was already there.
  window.numoraSignUpUsedEmail = user => {
    const tried = get(TRYING), made = user?.createdAt ? +new Date(user.createdAt) : NaN;
    set(TRYING, false);
    // An account made more than a minute before the sign up click was already there.
    const used = tried > 0 && Date.now() - tried < 30 * 60000 && made < tried - 60000;
    // Logging out can reload the page, so the message waits here until it is answered.
    if (used) set(USED, true);
    return used;
  };
  window.numoraForgetUsedEmail = () => set(USED, false);

  // Shows the message if it is waiting. next gets 'signIn' or 'signUp'.
  window.numoraUsedEmailMessage = next => {
    if (!get(USED)) return false;
    const es = localStorage.getItem('numoraLanguage') === 'es';
    document.querySelector('#numora-signup-notice')?.remove();
    const box = document.createElement('dialog');
    box.id = 'numora-signup-notice';
    box.setAttribute('aria-labelledby', 'numora-signup-notice-title');
    box.style.cssText = 'width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:26px 24px;border:0;border-radius:18px;background:#fff;color:#192433;font:500 16px/1.5 "DM Sans",sans-serif;text-align:center;box-shadow:0 24px 70px rgba(10,20,40,.4)';
    const button = 'min-height:46px;padding:11px 18px;border-radius:12px;font:700 15px DM Sans,sans-serif;cursor:pointer;';
    box.innerHTML = `<div style="font-size:40px;line-height:1.2" aria-hidden="true">✋</div>
      <h2 id="numora-signup-notice-title" style="margin:8px 0;font-size:22px;color:#192433">${es ? 'Este correo ya tiene una cuenta' : 'This email already has an account'}</h2>
      <p style="margin:0 0 20px;color:#46536a">${es ? 'No puedes registrarte otra vez con él. Usa otro correo o una cuenta diferente.' : 'You can’t sign up with it again. Use another email or use a different account.'}</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"><button type="button" value="signUp" style="${button}border:0;background:#2563eb;color:#fff">${es ? 'Usar otro correo' : 'Use another email'}</button><button type="button" value="signIn" style="${button}border:1px solid #c9d3e3;background:#fff;color:#192433">${es ? 'Usar otra cuenta' : 'Use a different account'}</button></div>`;
    let choice = 'signIn';
    box.addEventListener('click', event => {
      const picked = event.target.closest('button')?.value;
      if (picked) { choice = picked; box.close(); }
    });
    box.addEventListener('close', () => { box.remove(); set(USED, false); next(choice); });
    document.body.append(box);
    box.showModal();
    return true;
  };
})();
