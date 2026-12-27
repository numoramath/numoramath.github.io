/* Saves each logged-in learner's whole progress in Supabase, so it shows up on any device.
   Clerk is still the log in: its token tells Supabase who is asking, and the rules in
   supabase-setup.sql let people reach only their own row. clerk-auth.js calls this. */
(() => {
  const url = String(window.NUMORA_SUPABASE_URL || '').trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
  const key = String(window.NUMORA_SUPABASE_PUBLISHABLE_KEY || '').trim();
  if (!url || !key) return;
  let secret = key.startsWith('sb_secret_');
  try { secret = secret || JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role'; } catch {}
  if (secret) { console.error('Numora: that is a SECRET Supabase key. Take it out of supabase-config.js and make a new one in Supabase.'); return; }

  let who = '', stamp = null, ready = false, timer = 0, queue = Promise.resolve(), waiting = null;

  async function ask(clerk, method, query, body) {
    const token = await clerk.session?.getToken();
    if (!token) throw new Error('Not logged in.');
    const stop = new AbortController(), limit = setTimeout(() => stop.abort(), 10000);
    try {
      const answer = await fetch(`${url}/rest/v1/numora_progress${query}`, {
        method, signal: stop.signal, body: body && JSON.stringify(body),
        headers: { apikey: key, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Prefer: 'return=representation' }
      });
      if (answer.status === 409) return []; // Another device added the row first.
      if (!answer.ok) throw new Error(`Supabase said ${answer.status}: ${(await answer.text()).slice(0, 200)}`);
      return await answer.json();
    } finally { clearTimeout(limit); }
  }
  const mine = id => `?user_id=eq.${encodeURIComponent(id)}`;

  async function read(clerk, id) {
    const [row] = await ask(clerk, 'GET', `${mine(id)}&select=progress,updated_at`);
    stamp = row?.updated_at || null;
    return row?.progress || null;
  }
  // Whoever is further along wins, and anything only the other copy has is kept too.
  function mix(here, online) {
    const onlineWins = Boolean(online) && numoraProgressScore(online) > numoraProgressScore(here);
    return { onlineWins, progress: onlineWins ? { ...here, ...online } : { ...(online || {}), ...here } };
  }
  /* Saves only on top of the copy this device last saw. If another device saved in between,
     nothing changes and it answers false. */
  async function write(clerk, id, progress) {
    const [row] = stamp
      ? await ask(clerk, 'PATCH', `${mine(id)}&updated_at=eq.${encodeURIComponent(stamp)}&select=updated_at`, { progress })
      : await ask(clerk, 'POST', '?select=updated_at', { user_id: id, progress });
    if (row) stamp = row.updated_at;
    return Boolean(row);
  }

  const still = (clerk, id) => clerk.user?.id === id && who === id;
  /* Brings this device and Supabase together. getProgress reads what is on this device now,
     and useProgress puts a newer online copy on this device. */
  async function meet(clerk, id, getProgress, useProgress) {
    for (let tries = 0; tries < 3; tries++) {
      const online = await read(clerk, id);
      if (!still(clerk, id)) return;
      const here = getProgress() || {}, best = mix(here, online);
      if (best.onlineWins || Object.keys(best.progress).length > Object.keys(here).length) useProgress(best.progress, best.onlineWins);
      ready = true;
      if (online && Object.keys(best.progress).every(name => online[name] === best.progress[name])) return;
      if (await write(clerk, id, best.progress)) return;
    }
  }
  const line = work => { queue = queue.then(work).catch(error => console.warn('Numora online saving:', error.message)); return queue; };

  let hooks = null;
  async function saveNow() {
    if (!waiting || !hooks) return;
    const { clerk, id, getProgress, useProgress } = hooks;
    if (!still(clerk, id)) { waiting = null; return; }
    // Never save before the online copy was read, or a new device could replace it with an empty one.
    if (!ready) return meet(clerk, id, getProgress, useProgress);
    const progress = waiting;
    waiting = null;
    try { if (!(await write(clerk, id, progress))) await meet(clerk, id, getProgress, useProgress); }
    catch (error) { waiting = waiting || progress; throw error; }
  }

  window.numoraCloud = {
    start(clerk, getProgress, useProgress) {
      const id = clerk.user?.id;
      if (!id || who === id) return;
      who = id; stamp = null; ready = false; waiting = null;
      hooks = { clerk, id, getProgress, useProgress };
      line(() => meet(clerk, id, getProgress, useProgress));
    },
    save(progress) {
      if (!who) return;
      waiting = progress;
      clearTimeout(timer);
      timer = setTimeout(() => line(saveNow), 2500);
    },
    finish() { clearTimeout(timer); return line(saveNow); },
    stop() { clearTimeout(timer); who = ''; stamp = null; ready = false; waiting = null; hooks = null; }
  };
  window.addEventListener('online', () => { if (who) line(saveNow); });
})();
