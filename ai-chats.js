// The chat list in Numora AI: pinned chats first, and a menu on each chat to
// pin, rename, download or delete it.
(() => {
  const list = document.querySelector('#chatList');
  if (!list || typeof renderChats !== 'function') return;
  let open = '', mode = ''; // which chat's menu is open, and whether it is renaming or deleting
  const find = id => chats.find(c => String(c.id) === String(id));
  const attr = text => escapeHtml(text).replace(/"/g, '&quot;');

  function menuHtml(chat) {
    const id = chat.id;
    if (mode === 'rename') return `<form class="chat-menu" data-chat-rename="${id}"><input maxlength="60" value="${attr(chat.title)}" aria-label="New name for this chat"><button>Save</button><button type="button" data-chat-act="back">Cancel</button></form>`;
    if (mode === 'delete') return `<div class="chat-menu"><span>Delete this chat for good?</span><button type="button" class="danger" data-chat-act="delete-yes">Delete</button><button type="button" data-chat-act="back">Keep</button></div>`;
    return `<div class="chat-menu"><button type="button" data-chat-act="pin">${chat.pinned ? 'Unpin' : '📌 Pin'}</button><button type="button" data-chat-act="rename">Rename</button><button type="button" data-chat-act="download">Download</button><button type="button" data-chat-act="delete">Delete</button></div>`;
  }
  renderChats = function () {
    const term = chatSearch.trim().toLowerCase();
    const shown = term ? chats.filter(c => c.title.toLowerCase().includes(term) || (c.messages || []).some(m => String(m.text || '').toLowerCase().includes(term))) : chats;
    if (!shown.length) { list.innerHTML = `<div class="chat-item">${chats.length ? 'No chats found' : 'Your conversations appear here'}</div>`; return; }
    const newest = [...shown].reverse();
    list.innerHTML = [...newest.filter(c => c.pinned), ...newest.filter(c => !c.pinned)].map(c => {
      const isOpen = open === String(c.id);
      return `<div class="chat-row"><button class="chat-item ${c.messages === active ? 'active' : ''}" data-chat="${c.id}">${c.pinned ? '📌' : '✦'} ${escapeHtml(c.title)}</button><button type="button" class="chat-more" data-chat-more="${c.id}" aria-expanded="${isOpen}" aria-label="Options for ${attr(c.title)}">⋯</button></div>${isOpen ? menuHtml(c) : ''}`;
    }).join('');
  };
  function redraw(focus) { renderChats(); if (focus) list.querySelector(focus)?.focus(); }
  function download(chat) {
    const text = [chat.title, '', ...(chat.messages || []).filter(m => !m.thinking && m.text).flatMap(m => [`${m.role === 'user' ? 'You' : 'Numora AI'}:`, String(m.text).replace(/\*\*(.+?)\*\*/g, '$1'), ''])].join('\r\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    link.download = `${chat.title.replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 40) || 'numora-chat'}.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  }

  list.addEventListener('click', event => {
    const more = event.target.closest('[data-chat-more]');
    if (more) {
      const id = more.dataset.chatMore;
      open = open === id ? '' : id;
      mode = '';
      redraw(`[data-chat-more="${id}"]`);
      return;
    }
    const act = event.target.closest('[data-chat-act]')?.dataset.chatAct, chat = find(open);
    if (!act || !chat) return;
    const dots = `[data-chat-more="${chat.id}"]`;
    if (act === 'pin') { chat.pinned = !chat.pinned; open = ''; save(); redraw(dots); }
    else if (act === 'rename') { mode = 'rename'; redraw('.chat-menu input'); list.querySelector('.chat-menu input')?.select(); }
    else if (act === 'download') { download(chat); open = ''; redraw(dots); }
    else if (act === 'delete') { mode = 'delete'; redraw('[data-chat-act="back"]'); }
    else if (act === 'back') { mode = ''; redraw(dots); }
    else if (act === 'delete-yes') {
      const wasActive = chat.messages === active;
      chats.splice(chats.indexOf(chat), 1);
      open = mode = '';
      save();
      if (wasActive) document.querySelector('#newChat').click();
      redraw();
      toast('Chat deleted');
    }
  });
  list.addEventListener('submit', event => {
    event.preventDefault();
    const chat = find(event.target.dataset.chatRename), name = event.target.querySelector('input').value.trim();
    if (!chat || !name) return;
    chat.title = name;
    open = mode = '';
    save();
    if (chat.messages === active) document.querySelector('#title').textContent = name;
    redraw(`[data-chat-more="${chat.id}"]`);
  });
  list.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !open) return;
    const id = open;
    open = mode = '';
    redraw(`[data-chat-more="${id}"]`);
  });
  renderChats();
})();
