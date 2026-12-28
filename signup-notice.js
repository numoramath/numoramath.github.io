/* One email has one account. When someone signs up with Google or Microsoft and that email already has an
   account, Clerk logs them in to it without a word. Signing up should never do that, so the page logs them
   out again and asks what they want to do.
   Used by the main page (clerk-auth.js) and the Numora AI page (ai-clerk.js). */
(() => {
  const TRYING = 'numoraTryingSignUp', USED = 'numoraSignUpUsedEmail', HAS_KEY = 'numoraUsedEmailHasPasskey', EMAIL = 'numoraUsedEmailAddress', WANTS = 'numoraWantsPasskey';
  const text = (key, value) => { try { if (value === undefined) return sessionStorage.getItem(key) || ''; if (value) sessionStorage.setItem(key, value); else sessionStorage.removeItem(key); } catch {} return ''; };
  const get = key => { try { return Number(sessionStorage.getItem(key)) || 0; } catch { return 0; } };
  const set = (key, on) => { try { if (on) sessionStorage.setItem(key, String(Date.now())); else sessionStorage.removeItem(key); } catch {} };

  // Passkeys have to be turned on in the Clerk dashboard. Until then nothing about them is shown.
  window.numoraPasskeysOn = () => {
    const env = window.Clerk?.__unstable__environment || window.Clerk?.__internal_environment;
    return Boolean(env?.userSettings?.attributes?.passkey?.enabled && window.PublicKeyCredential);
  };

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
    if (used) { set(USED, true); set(HAS_KEY, user.passkeys?.length > 0); text(EMAIL, user.primaryEmailAddress?.emailAddress?.trim().toLowerCase() || ''); }
    return used;
  };
  window.numoraForgetUsedEmail = () => set(USED, false);

  // True once, after someone pressed Turn on a passkey and then logged in to that same account.
  window.numoraPasskeyWanted = user => {
    const wanted = text(WANTS);
    if (!wanted || !user) return false;
    text(WANTS, '');
    return wanted === user.primaryEmailAddress?.emailAddress?.trim().toLowerCase() && !user.passkeys?.length;
  };

  // Shows the message if it is waiting. next gets 'signIn' or 'signUp'.
  window.numoraUsedEmailMessage = next => {
    if (!get(USED)) return false;
    const es = localStorage.getItem('numoraLanguage') === 'es';
    document.querySelector('#numora-signup-notice')?.remove();
    const box = document.createElement('dialog');
    box.id = 'numora-signup-notice';
    box.setAttribute('aria-labelledby', 'numora-signup-notice-title');
    box.style.cssText = 'width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:26px 24px;border:0;border-radius:18px;background:#fff;color:#192433;font:500 16px/1.5 "DM Sans",sans-serif;text-align:center;box-shadow:0 24px 70px rgba(10,20,40,.4)';
    // Only the owner can use the passkey, because their own device asks for their face, fingerprint or PIN.
    const passkeys = window.numoraPasskeysOn(), hasKey = passkeys && get(HAS_KEY) > 0;
    const main = 'border:0;background:#2563eb;color:#fff', plain = 'border:1px solid #c9d3e3;background:#fff;color:#192433';
    // The same passkey part as in Settings.
    const tip = hasKey
      ? (es ? 'activado. ¿Es tu cuenta? Entra con tu cara, huella o el PIN de tu dispositivo.' : 'on. Is this your account? Get in with your face, fingerprint or device PIN.')
      : (es ? 'desactivado. ¿Es tu cuenta? Inicia sesión una vez y crea un passkey. Después entrarás con tu cara, huella o el PIN de tu dispositivo.' : 'off. Is this your account? Log in once and make a passkey. After that you get in with your face, fingerprint or device PIN.');
    const button = 'min-height:46px;padding:11px 18px;border-radius:12px;font:700 15px DM Sans,sans-serif;cursor:pointer;';
    box.innerHTML = `<div style="font-size:40px;line-height:1.2" aria-hidden="true">✋</div>
      <h2 id="numora-signup-notice-title" style="margin:8px 0;font-size:22px;color:#192433">${es ? 'Este correo ya tiene una cuenta' : 'This email already has an account'}</h2>
      <p style="margin:0 0 ${passkeys ? 16 : 20}px;color:#46536a">${es ? 'No puedes registrarte otra vez con él. Usa otro correo o una cuenta diferente.' : 'You can’t sign up with it again. Use another email or use a different account.'}</p>
      ${passkeys ? `<div style="margin:0 0 16px;padding:14px 16px;border:1px solid #c9d3e3;border-radius:14px;background:#f4f7fc;text-align:left"><p style="margin:0 0 12px;color:#46536a"><b style="color:#192433">Passkey</b>: ${tip}</p><button type="button" value="${hasKey ? 'passkey' : 'makePasskey'}" style="${button}${main};width:100%">🔑 ${hasKey ? (es ? 'Usar passkey' : 'Use passkey') : (es ? 'Crear un passkey' : 'Make a passkey')}</button></div>` : ''}<p data-passkey-says role="status" style="margin:0;color:#b42318;font-weight:700"></p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"><button type="button" value="signUp" style="${button}${passkeys ? plain : main}">${es ? 'Usar otro correo' : 'Use another email'}</button><button type="button" value="signIn" style="${button}${plain}">${es ? 'Usar otra cuenta' : 'Use a different account'}</button></div>`;
    let choice = 'signIn';
    box.addEventListener('click', event => {
      const picked = event.target.closest('button')?.value;
      if (picked === 'passkey') { usePasskey(event.target.closest('button')); return; }
      // Only the owner can log in, so nobody else can add a passkey to the account.
      if (picked === 'makePasskey') { text(WANTS, text(EMAIL)); choice = 'signIn'; box.close(); finish(); return; }
      if (picked) { text(WANTS, ''); choice = picked; box.close(); finish(); }
    });
    async function usePasskey(pressed) {
      const says = box.querySelector('[data-passkey-says]');
      says.textContent = '';
      pressed.disabled = true;
      set(TRYING, false);
      try {
        const clerk = window.Clerk, result = await clerk.client.signIn.authenticateWithPasskey({ flow: 'discoverable' });
        if (result.status !== 'complete') throw new Error(`Passkey log in stopped at ${result.status}`);
        await clerk.setActive({ session: result.createdSessionId });
        choice = '';
        box.close(); finish();
      } catch (error) {
        console.warn('Numora passkey:', error);
        pressed.disabled = false;
        says.style.marginBottom = '12px';
        says.textContent = es ? 'El passkey no funcionó. Inténtalo otra vez o usa otra opción.' : 'The passkey didn’t work. Try again or pick another choice.';
      }
    }
    // The close event can come late, so the buttons don't wait for it.
    const finish = () => { if (!box.isConnected) return; box.remove(); set(USED, false); set(HAS_KEY, false); text(EMAIL, ''); if (choice && !window.Clerk?.user) next(choice); };
    box.addEventListener('close', finish);
    document.body.append(box);
    box.showModal();
    return true;
  };
})();
