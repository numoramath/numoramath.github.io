/* Lab missions: three goals in each math lab. Numora checks them by itself while you change the lab.
   Each mission gives 5 XP one time. Saved in numoraLabMissions as { "quad-0": 1 }.
   The labs draw with numoraPaint (lab-paint.js), so the missions card is added to what they draw.
   Needs lab-paint.js first, and must come before a lab is opened. */
(() => {
  const paint = window.numoraPaint;
  if (typeof paint !== 'function') return;
  const KEY = 'numoraLabMissions', XP = 5;
  const es = () => localStorage.getItem('numoraLanguage') === 'es';
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  const list = text => [...new Set(String(text).split(',').map(x => x.trim()).filter(Boolean))];
  const numbers = text => String(text).split(',').map(x => x.trim()).filter(Boolean).map(Number).filter(Number.isFinite);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const prime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const minutes = text => { const [h, m] = text.split(':').map(Number); return h * 60 + m; };

  // Each lab: what to look for on the page, and [mission, hint, mission in Spanish, hint in Spanish, check].
  // In a check, v('x') is the number in a box, t('x') is its text and p is the page.
  const LABS = {
    quad: ['[data-ml="quad:a"]', [
      ['Make a parabola that opens down.', 'Look at a. What happens when it is less than 0?', 'Haz una parábola que abra hacia abajo.', 'Mira a. ¿Qué pasa cuando es menor que 0?', v => v('quad:a') < 0],
      ['Make a parabola that never touches the x-axis.', 'Move c until it says No real roots.', 'Haz una parábola que nunca toque el eje x.', 'Mueve c hasta que no haya raíces reales.', v => v('quad:b') ** 2 < 4 * v('quad:a') * v('quad:c')],
      ['Make a parabola that touches the x-axis just one time.', 'You need a discriminant of 0. Try a = 1 and b = 2.', 'Haz una parábola que toque el eje x una sola vez.', 'El discriminante debe ser 0. Prueba a = 1 y b = 2.', v => near(v('quad:b') ** 2, 4 * v('quad:a') * v('quad:c'))]
    ]],
    pyth: ['[data-ml="pyth:a"]', [
      ['Make c exactly 10.', 'You need a² + b² = 100. One leg is 6.', 'Haz que c sea exactamente 10.', 'Necesitas a² + b² = 100. Un cateto mide 6.', v => v('pyth:a') ** 2 + v('pyth:b') ** 2 === 100],
      ['Make c exactly 13.', 'You need a² + b² = 169. One leg is 5.', 'Haz que c sea exactamente 13.', 'Necesitas a² + b² = 169. Un cateto mide 5.', v => v('pyth:a') ** 2 + v('pyth:b') ** 2 === 169],
      ['Make a right triangle with two equal legs.', 'Set a and b to the same number.', 'Haz un triángulo rectángulo con dos catetos iguales.', 'Pon el mismo número en a y en b.', v => v('pyth:a') === v('pyth:b')]
    ]],
    matrix: ['[data-ml="matrix:a11"]', [
      ['Give matrix A a determinant of 0, without using any zeros.', 'Try making the bottom row the same as the top row.', 'Haz que el determinante de A sea 0 sin usar ceros.', 'Prueba a poner la misma fila arriba y abajo.', v => { const a = ['a11', 'a12', 'a21', 'a22'].map(k => v(`matrix:${k}`)); return a.every(Boolean) && a[0] * a[3] === a[1] * a[2]; }],
      ['Make A + B equal all zeros.', 'Matrix B needs the opposite of each number in A.', 'Haz que A + B sea todo ceros.', 'B necesita el opuesto de cada número de A.', (v, t, p) => p.querySelector('[data-ml-op="add"].active') && ['11', '12', '21', '22'].every(k => v(`matrix:a${k}`) + v(`matrix:b${k}`) === 0)],
      ['Pick A × B, and make the answer the same as A.', 'Use 1, 0 on top and 0, 1 on the bottom in B.', 'Elige A × B y haz que el resultado sea igual a A.', 'En B pon 1, 0 arriba y 0, 1 abajo.', (v, t, p) => p.querySelector('[data-ml-op="mul"].active') && ['11', '12', '21', '22'].every((k, i) => v(`matrix:b${k}`) === [1, 0, 0, 1][i])]
    ]],
    seq: ['[data-ml="seq:a1"]', [
      ['Make an arithmetic sequence that goes down.', 'Use a common difference less than 0.', 'Haz una sucesión aritmética que baje.', 'Usa una diferencia menor que 0.', (v, t, p) => p.querySelector('[data-ml-seq="arith"].active') && v('seq:step') < 0],
      ['Make a sequence where each number is double the one before.', 'Pick Geometric. What do you multiply by to double?', 'Haz una sucesión donde cada número sea el doble del anterior.', 'Elige geométrica. ¿Por cuánto multiplicas para doblar?', (v, t, p) => p.querySelector('[data-ml-seq="geom"].active') && v('seq:step') === 2 && v('seq:a1') !== 0],
      ['Make term 10 equal 100.', 'Pick Arithmetic, start at 10 and set n to 10. How big is each jump?', 'Haz que el término 10 sea 100.', 'Elige aritmética, empieza en 10 y pon n en 10. ¿De cuánto es cada salto?', (v, t, p) => v('seq:n') === 10 && near(p.querySelector('[data-ml-seq="arith"].active') ? v('seq:a1') + 9 * v('seq:step') : v('seq:a1') * v('seq:step') ** 9, 100)]
    ]],
    roman: ['[data-ml-raw="roman:decimal"]', [
      ['Find the number that is 10000 in binary.', 'Each new place in binary is worth double: 1, 2, 4, 8…', 'Halla el número que en binario es 10000.', 'Cada lugar en binario vale el doble: 1, 2, 4, 8…', v => v('roman:decimal') === 16],
      ['Type the Roman numeral for 49.', '40 is XL and 9 is IX.', 'Escribe 49 en números romanos.', '40 es XL y 9 es IX.', (v, t) => t('roman:roman').trim().toUpperCase() === 'XLIX'],
      ['Find the number that is FF in hex.', 'F is 15, so FF is 15 × 16 + 15.', 'Halla el número que en hexadecimal es FF.', 'F es 15, así que FF es 15 × 16 + 15.', v => v('roman:decimal') === 255]
    ]],
    venn: ['[data-ml-raw="venn:a"]', [
      ['Make two sets with nothing in common.', 'No number can be in both boxes.', 'Haz dos conjuntos sin nada en común.', 'Ningún número puede estar en los dos.', (v, t) => { const a = list(t('venn:a')), b = list(t('venn:b')); return a.length && b.length && !a.some(x => b.includes(x)); }],
      ['Put all of set B inside set A, and keep A bigger.', 'Everything in B must be in A too.', 'Pon todo el conjunto B dentro de A, con A más grande.', 'Todo lo de B también debe estar en A.', (v, t) => { const a = list(t('venn:a')), b = list(t('venn:b')); return b.length && a.length > b.length && b.every(x => a.includes(x)); }],
      ['Make the union have exactly 10 things.', 'The union counts each thing one time, even if it is in both.', 'Haz que la unión tenga exactamente 10 cosas.', 'La unión cuenta cada cosa una vez, aunque esté en los dos.', (v, t) => new Set([...list(t('venn:a')), ...list(t('venn:b'))]).size === 10]
    ]],
    time: ['[data-ml-raw="time:start"]', [
      ['Make the elapsed time exactly 2 hours 30 minutes.', 'Count 2 hours on from the start, then 30 minutes.', 'Haz que pasen exactamente 2 horas y 30 minutos.', 'Cuenta 2 horas desde el inicio y luego 30 minutos.', (v, t) => t('time:start') && t('time:end') && (minutes(t('time:end')) - minutes(t('time:start')) + 1440) % 1440 === 150],
      ['Make a time that starts at night and ends the next morning.', 'Start after 6:00 PM and end before noon.', 'Haz un tiempo que empiece de noche y termine la mañana siguiente.', 'Empieza después de las 6:00 PM y termina antes del mediodía.', (v, t) => t('time:start') && t('time:end') && minutes(t('time:start')) >= 1080 && minutes(t('time:end')) < 720],
      ['Add minutes to land on exactly 12:00 PM.', 'How many minutes are there from the start time to noon?', 'Suma minutos para llegar justo a las 12:00 PM.', '¿Cuántos minutos hay desde el inicio hasta el mediodía?', (v, t) => t('time:start') && v('time:addMin') > 0 && (minutes(t('time:start')) + v('time:addMin')) % 1440 === 720]
    ]],
    stats: ['[data-ml-raw="stats:raw"]', [
      ['Type 3 or more different numbers with a mean of 10.', 'Balance them around 10, like one 2 below and one 2 above.', 'Escribe 3 o más números diferentes con una media de 10.', 'Equilíbralos alrededor de 10: uno 2 por debajo y otro 2 por encima.', (v, t) => { const n = numbers(t('stats:raw')); return n.length > 2 && new Set(n).size === n.length && near(n.reduce((a, b) => a + b, 0), 10 * n.length); }],
      ['Make a set with exactly two modes.', 'Two numbers must show up the most, the same number of times.', 'Haz un conjunto con exactamente dos modas.', 'Dos números deben aparecer más, la misma cantidad de veces.', (v, t) => { const n = numbers(t('stats:raw')), many = [...new Set(n)].map(x => n.filter(y => y === x).length), top = Math.max(0, ...many); return top > 1 && many.filter(c => c === top).length === 2; }],
      ['Type 3 or more numbers with a range of 0.', 'The biggest and the smallest must be the same.', 'Escribe 3 o más números con un rango de 0.', 'El mayor y el menor deben ser iguales.', (v, t) => { const n = numbers(t('stats:raw')); return n.length > 2 && new Set(n).size === 1; }]
    ]],
    vol: ['[data-ml-shape]', [
      ['Make a cube with a volume of 27.', 'What number times itself, and times itself again, is 27?', 'Haz un cubo con un volumen de 27.', '¿Qué número por sí mismo, y otra vez por sí mismo, da 27?', (v, t, p) => p.querySelector('[data-ml-shape="cube"].active') && v('vol:r') === 3],
      ['Make a prism with a volume of 100.', 'Find three numbers that multiply to 100.', 'Haz un prisma con un volumen de 100.', 'Busca tres números que multiplicados den 100.', (v, t, p) => p.querySelector('[data-ml-shape="prism"].active') && ['l', 'w', 'h'].every(k => v(`vol:${k}`) > 0) && near(v('vol:l') * v('vol:w') * v('vol:h'), 100)],
      ['Make a cylinder with a volume over 1,000.', 'The radius counts twice, so make it bigger first.', 'Haz un cilindro con un volumen mayor que 1,000.', 'El radio cuenta dos veces, así que agrándalo primero.', (v, t, p) => p.querySelector('[data-ml-shape="cylinder"].active') && Math.PI * v('vol:r') ** 2 * v('vol:h') > 1000]
    ]],
    percent: ['#percent-num', [
      ['Show one quarter of the grid.', 'One quarter of 100 squares is 100 ÷ 4.', 'Muestra un cuarto de la cuadrícula.', 'Un cuarto de 100 cuadros es 100 ÷ 4.', v => v('#percent-num') === 25],
      ['Find 20% of 50.', 'Set the percent to 20 and the whole amount to 50.', 'Halla el 20% de 50.', 'Pon el porcentaje en 20 y el total en 50.', v => v('#percent-num') === 20 && v('#percent-base') === 50],
      ['Make the answer 30 without using 100%.', 'Try 50% first. Half of what number is 30?', 'Haz que el resultado sea 30 sin usar el 100%.', 'Prueba con 50%. ¿La mitad de qué número es 30?', v => v('#percent-num') < 100 && near(v('#percent-num') * v('#percent-base') / 100, 30)]
    ]],
    factor: ['#factor-a', [
      ['Pick two different prime numbers.', 'A prime has only two factors: 1 and itself.', 'Elige dos números primos diferentes.', 'Un primo solo tiene dos divisores: 1 y él mismo.', v => v('#factor-a') !== v('#factor-b') && prime(v('#factor-a')) && prime(v('#factor-b'))],
      ['Pick two different numbers with a GCF of 5.', 'Both numbers must be in the 5 times table, but not both in the 10s.', 'Elige dos números diferentes con un MCD de 5.', 'Los dos deben estar en la tabla del 5, pero no los dos en la del 10.', v => v('#factor-a') !== v('#factor-b') && gcd(v('#factor-a'), v('#factor-b')) === 5],
      ['Pick two different numbers with an LCM of 30.', 'Both numbers must fit into 30 evenly. Try 6 and one more.', 'Elige dos números diferentes con un MCM de 30.', 'Los dos deben caber justo en 30. Prueba 6 y otro.', v => { const a = v('#factor-a'), b = v('#factor-b'); return a !== b && a * b / gcd(a, b) === 30; }]
    ]],
    graph: ['[data-graph-range="m1"]', [
      ['Make a flat line.', 'A flat line has a slope of 0.', 'Haz una línea horizontal.', 'Una línea horizontal tiene pendiente 0.', v => v('m1') === 0],
      ['Make a line that goes down from left to right.', 'The slope must be less than 0.', 'Haz una línea que baje de izquierda a derecha.', 'La pendiente debe ser menor que 0.', v => v('m1') < 0],
      ['Make a line that goes through (4, 0).', 'Try a slope of 1. Then move b until y is 0 when x is 4.', 'Haz una línea que pase por (4, 0).', 'Prueba una pendiente de 1. Luego mueve b hasta que y sea 0 cuando x es 4.', v => v('m1') !== 0 && near(4 * v('m1') + v('b1'), 0)]
    ]]
  };
  const TOTAL = Object.values(LABS).reduce((sum, [, missions]) => sum + missions.length, 0);

  const saved = () => { try { const data = JSON.parse(localStorage.getItem(KEY) || '{}'); return data && typeof data === 'object' && !Array.isArray(data) ? data : {}; } catch { return {}; } };
  const hints = new Set();
  let last = null;

  function card(lab, missions, done) {
    const s = es(), count = missions.filter((m, i) => done[`${lab}-${i}`]).length, all = Object.keys(done).filter(k => LABS[k.split('-')[0]]).length;
    return `<section class="card lab-missions" translate="no" aria-label="${s ? 'Misiones del laboratorio' : 'Lab missions'}">
      <div class="lab-missions-head"><h2>🎯 ${s ? 'Misiones del laboratorio' : 'Lab missions'}</h2><span>${count} ${s ? 'de' : 'of'} ${missions.length}</span></div>
      <ul>${missions.map(([en, enHint, sp, spHint], i) => {
        const id = `${lab}-${i}`, ok = Boolean(done[id]), open = hints.has(id) && !ok;
        return `<li class="${ok ? 'is-done' : ''}"><span class="lab-mission-mark" aria-hidden="true">${ok ? '✓' : i + 1}</span><div><strong>${s ? sp : en}</strong><small>${ok ? (s ? '¡Misión cumplida!' : 'Mission done!') : open ? `💡 ${s ? spHint : enHint}` : (s ? `Gana ${XP} XP` : `Earn ${XP} XP`)}</small></div><button type="button" class="text-link" data-lab-hint="${id}" aria-expanded="${open}"${ok ? ' hidden' : ''}>${open ? (s ? 'Ocultar' : 'Hide') : (s ? 'Pista' : 'Hint')}</button></li>`;
      }).join('')}</ul>
      <p>${s ? `En todos los laboratorios: ${all} de ${TOTAL} misiones cumplidas.` : `In all the labs: ${all} of ${TOTAL} missions done.`}</p>
    </section>`;
  }

  window.numoraPaint = (root, html) => {
    const page = document.createElement('template');
    page.innerHTML = html;
    const wrap = page.content.firstElementChild, lab = wrap && Object.keys(LABS).find(id => page.content.querySelector(LABS[id][0]));
    if (!lab) { last = null; return paint(root, html); }
    const missions = LABS[lab][1], done = saved(), p = page.content;
    const text = name => p.querySelector(name[0] === '#' ? name : name.includes(':') ? `[data-ml="${name}"],[data-ml-raw="${name}"]` : `[data-graph-range="${name}"]`)?.getAttribute('value') ?? '';
    const value = name => { const got = text(name); return got === '' ? NaN : Number(got); };
    const won = missions.map((m, i) => `${lab}-${i}`).filter((id, i) => !done[id] && missions[i][4](value, text, p));
    if (won.length) {
      won.forEach(id => { done[id] = 1; });
      localStorage.setItem(KEY, JSON.stringify(done));
      if (typeof window.setXpBalance === 'function') window.setXpBalance(window.getXpBalance() + won.length * XP, 'Lab mission');
      window.showToast?.(es() ? `🎯 ¡Misión cumplida! +${won.length * XP} XP` : `🎯 Mission done! +${won.length * XP} XP`);
    }
    wrap.insertAdjacentHTML('beforeend', card(lab, missions, done));
    last = [root, html];
    return paint(root, page.innerHTML);
  };

  document.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest('[data-lab-hint]') : null;
    if (!button || !last) return;
    const id = button.dataset.labHint;
    if (!hints.delete(id)) hints.add(id);
    window.numoraPaint(...last);
  });
  window.numoraLabMissions = { LABS, saved };
})();
