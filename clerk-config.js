window.NUMORA_CLERK_PUBLISHABLE_KEY = 'pk_test_YWJsZS1rYXR5ZGlkLTkzMDQuY2xlcmsuYWNjb3VudHMuZGV2JA';

/* Clerk only works on a web address. When Numora is opened as a file (double-clicking index.html),
   show where to log in instead of Clerk's "prohibited URL scheme" error. Returns true if shown. */
window.numoraNeedsWebsite = function (onGuest) {
  if (/^https?:$/.test(location.protocol)) return false;
  document.querySelector('#numora-web-only')?.remove();
  const page = document.querySelector('#authModal') ? 'ai.html' : '';
  const box = document.createElement('dialog');
  box.id = 'numora-web-only';
  box.setAttribute('aria-labelledby', 'numora-web-only-title');
  box.style.cssText = 'max-width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:26px;border:0;border-radius:18px;background:#fff;color:#18263b;font-family:inherit;line-height:1.5;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.35)';
  box.innerHTML = `<h2 id="numora-web-only-title" style="margin:0 0 10px;font-size:22px;color:#18263b">Log in on the Numora website</h2>
    <p style="margin:0 0 18px;color:#44526a">You opened Numora as a file on this computer. Logging in and signing up only work on the website.</p>
    <a href="https://numoramath.github.io/${page}" style="display:block;padding:12px 18px;border-radius:12px;background:#4b3fd1;color:#fff;font-weight:700;text-decoration:none">Go to numoramath.github.io</a>
    <button type="button" style="margin-top:10px;padding:10px 18px;border:0;background:none;color:#44526a;font:inherit;font-weight:700;cursor:pointer">Keep going without logging in</button>`;
  const leave = () => { if (!box.isConnected) return; box.remove(); onGuest?.(); };
  box.querySelector('button').onclick = leave;
  box.addEventListener('close', leave); // The Esc key
  document.body.appendChild(box);
  box.showModal();
  return true;
};