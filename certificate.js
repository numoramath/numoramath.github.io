// A certificate for a finished lesson: see it, type the name you want on it, then print it.
// Open it with numoraCertificate({ lesson, group, why }).
(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const STYLES = { gold: ['Gold', '#b8860b', '#fffaf0'], blue: ['Blue', '#2456b8', '#f3f7ff'], green: ['Green', '#1c7a4d', '#f2fbf5'], pink: ['Pink', '#b8326e', '#fff4f9'] };
  let info = null, look = 'gold';

  const today = () => new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  function sheet(name) {
    const [, color, paper] = STYLES[look];
    return `<div class="nc" style="--c:${color};--p:${paper}"><div class="nc-in"><small>✦ NUMORA</small><h1>Certificate</h1><p>This certificate goes to</p><strong class="nc-name">${esc(name) || '&nbsp;'}</strong><p>${esc(info.why)}</p><strong class="nc-lesson">${esc(info.lesson)}</strong><p>${esc(info.group)}</p><div class="nc-foot"><span>${esc(info.date)}</span><b>🏆</b><span>Great work!</span></div></div></div>`;
  }
  const CSS = `.nc{padding:14px;background:var(--p);border:6px double var(--c);color:#26324a;font-family:Georgia,serif;text-align:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.nc-in{display:grid;justify-items:center;gap:.5em;padding:1.6em 1em;border:1px solid var(--c)}
.nc small{color:var(--c);font:700 .8em sans-serif;letter-spacing:.16em}
.nc h1{margin:0;color:var(--c);font-size:2.4em;line-height:1.1}
.nc p{margin:0;color:#4a566b}
.nc-name{min-width:60%;padding-bottom:.15em;border-bottom:2px solid var(--c);font-size:1.8em;overflow-wrap:anywhere}
.nc-lesson{font-size:1.3em}
.nc-foot{display:flex;align-items:center;justify-content:space-between;gap:1em;width:88%;margin-top:.8em}
.nc-foot b{font-size:2em}`;
  const BOX = `.nc-box{width:min(620px,calc(100vw - 24px));max-height:calc(100vh - 24px);padding:20px;border:1px solid var(--line);border-radius:18px;background:var(--paper);color:var(--ink);overflow:auto}
.nc-box::backdrop{background:rgba(15,22,38,.6)}
.nc-box h2{margin:0 0 12px;font-size:20px}
.nc-box label{display:grid;gap:5px;margin-bottom:12px;font-weight:600}
.nc-box input{padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--wash);color:var(--ink);font:inherit}
.nc-row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.nc-row+.nc{margin-bottom:14px}
.nc-grade{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:18px 0;padding:18px 20px}
.nc-row button[aria-pressed=true]{outline:3px solid var(--violet);outline-offset:1px}`;
  document.head.appendChild(document.createElement('style')).textContent = CSS + BOX;

  const box = document.body.appendChild(document.createElement('dialog'));
  box.className = 'nc-box';
  box.setAttribute('aria-label', 'Your certificate');
  const name = () => box.querySelector('input').value.trim();
  function draw() {
    box.querySelector('.nc').outerHTML = sheet(name());
    box.querySelectorAll('[data-nc-look]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ncLook === look)));
  }
  window.numoraCertificate = ({ lesson, group, why }) => {
    info = { lesson, group, why: why || 'for finishing the lesson', date: today() };
    const user = localStorage.getItem('numoraUser') || '';
    box.innerHTML = `<h2>Your certificate</h2><label>Name on the certificate<input type="text" maxlength="40" autocomplete="off" value="${esc(user === 'Guest' ? '' : user)}" placeholder="Type your name"></label>
      <div class="nc-row" role="group" aria-label="Color">${Object.entries(STYLES).map(([id, [label]]) => `<button type="button" class="secondary-btn" data-nc-look="${id}">${label}</button>`).join('')}</div><div class="nc"></div>
      <div class="nc-row"><button type="button" class="primary-btn" data-nc="print">Print</button><button type="button" class="secondary-btn" data-nc="close">Close</button></div>`;
    draw();
    if (!box.open) box.showModal();
  };
  function print() {
    document.querySelector('#nc-print')?.remove();
    const frame = document.createElement('iframe');
    frame.id = 'nc-print';
    frame.title = 'Certificate';
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
    frame.srcdoc = `<!doctype html><title>Numora certificate</title><style>@page{size:landscape;margin:12mm}body{margin:0;font-size:22px}${CSS}</style>${sheet(name())}`;
    frame.onload = () => { frame.contentWindow.focus(); frame.contentWindow.print(); };
    document.body.appendChild(frame);
  }
  box.addEventListener('input', draw);
  box.addEventListener('click', event => {
    if (event.target === box) { box.close(); return; }
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.ncLook) { look = button.dataset.ncLook; draw(); }
    else if (button.dataset.nc === 'print') { if (name()) print(); else box.querySelector('input').focus(); }
    else if (button.dataset.nc === 'close') box.close();
  });
  document.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest('[data-certificate]') : null;
    if (button) window.numoraCertificate({ lesson: button.dataset.certificate, group: button.dataset.group || '', why: button.dataset.why || '' });
  });

  // Every lesson in the grade is finished: offer a bigger certificate at home and after the last lesson.
  function gradeDone() {
    const grade = localStorage.getItem('numoraGrade') || 'Pre-K', names = window.gradeSkillNames?.[grade] || [];
    let done = [];
    try { done = JSON.parse(localStorage.getItem('numoraBadgeProgress') || '{}').finishedLessons || []; } catch { /* nothing saved yet */ }
    return names.length && names.every(name => done.includes(`${grade}|${name}`)) ? { grade, count: names.length } : null;
  }
  const page = document.querySelector('#app-content');
  function offerGrade() {
    const finish = page.querySelector('.lesson-finish-card .lesson-finish-actions'), home = page.querySelector('.continue-card');
    if (!(finish || home) || page.querySelector('[data-grade-certificate]')) return;
    const all = gradeDone();
    if (!all) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary-btn';
    Object.assign(button.dataset, { gradeCertificate: '', certificate: `${all.grade} Math`, group: `All ${all.count} lessons`, why: 'for finishing every lesson in' });
    button.textContent = `🎓 ${all.grade} certificate`;
    if (finish) { finish.appendChild(button); return; }
    const card = document.createElement('section');
    card.className = 'card nc-grade';
    card.innerHTML = `<strong>🎓 You finished every ${esc(all.grade)} lesson!</strong>`;
    card.appendChild(button);
    home.parentElement.after(card);
  }
  if (page) { new MutationObserver(offerGrade).observe(page, { childList: true, subtree: true }); offerGrade(); }
})();
