// The math labs redraw their whole page when a number or slider changes. Replacing
// the page used to throw away the box being typed in (one letter at a time) and
// stop a slider mid-drag. numoraPaint changes only the parts that are different,
// so the box or slider in use stays where it is.
(() => {
  const outOfStep = new WeakSet(); // boxes whose typed text differs from the value in use

  function syncElement(old, next) {
    for (const { name } of [...old.attributes]) if (!next.hasAttribute(name)) old.removeAttribute(name);
    for (const { name, value } of next.attributes) if (old.getAttribute(name) !== value) old.setAttribute(name, value);
    if (!(old instanceof HTMLInputElement)) return;
    if (old.type === 'checkbox' || old.type === 'radio') { old.checked = next.hasAttribute('checked'); return; }
    const value = next.getAttribute('value') ?? '';
    if (old.value === value) return;
    if (old === document.activeElement) outOfStep.add(old);
    else old.value = value;
  }

  function sync(old, next) {
    if (old.nodeType !== next.nodeType || old.nodeName !== next.nodeName) { old.replaceWith(next); return; }
    if (old.nodeType !== Node.ELEMENT_NODE) { if (old.data !== next.data) old.data = next.data; return; }
    syncElement(old, next);
    syncChildren(old, next);
  }

  function syncChildren(old, next) {
    const before = [...old.childNodes], after = [...next.childNodes];
    after.forEach((node, i) => { if (before[i]) sync(before[i], node); else old.append(node); });
    before.slice(after.length).forEach(node => node.remove());
  }

  // What was drawn last. The title on the page may have been changed to Spanish, so it can't be used to compare.
  let drawn = {};

  window.numoraPaint = (root, html) => {
    const template = document.createElement('template');
    template.innerHTML = html;
    const now = root.firstElementChild, next = template.content.firstElementChild;
    // A different page is drawn fresh; the same page is updated in place.
    const title = next?.querySelector('h1')?.textContent;
    if (root.childElementCount !== 1 || !next || now !== drawn.page || now.className !== next.className || title !== drawn.title) { root.innerHTML = html; drawn = { page: root.firstElementChild, title }; }
    else syncChildren(root, template.content);
  };

  // After leaving a box, show the value the page really used (such as 100 for 250%).
  document.addEventListener('focusout', event => {
    const box = event.target;
    if (!outOfStep.has(box)) return;
    outOfStep.delete(box);
    box.value = box.getAttribute('value') ?? '';
  });
})();
