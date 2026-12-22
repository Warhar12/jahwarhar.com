/* Website assistant for jahwarhar.com.
   Load with: <script src="/assets/js/chatbot.js" data-endpoint="https://WORKER-URL" defer></script> */
(function () {
  const me = document.currentScript;
  const endpoint = me && me.dataset.endpoint;
  if (!endpoint) return;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = me.src.replace(/js\/chatbot\.js.*$/, 'css/chatbot.css');
  document.head.appendChild(css);

  const KEY = 'jw-chat';
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) { history = []; }

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const launch = el('button', 'cb-launch');
  launch.type = 'button';
  launch.setAttribute('aria-expanded', 'false');
  launch.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  launch.appendChild(el('span', '', 'Ask about my work'));

  const panel = el('div', 'cb-panel');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Website assistant');
  const head = el('div', 'cb-head');
  const title = el('div');
  title.append(el('b', '', 'Website assistant'), el('small', '', 'AI answers from this website, in English or Malay. General guidance only: Dr J decides personally by email.'));
  const close = el('button', 'cb-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  head.append(title, close);
  const body = el('div', 'cb-body');
  body.setAttribute('aria-live', 'polite');
  const form = el('form', 'cb-form');
  const input = el('textarea');
  input.maxLength = 800;
  input.placeholder = 'Type your question…';
  input.setAttribute('aria-label', 'Your question');
  const send = el('button', '', 'Send');
  send.type = 'submit';
  form.append(input, send);
  const foot = el('div', 'cb-foot', 'Please don’t share personal or medical details here.');
  panel.append(head, body, form, foot);
  document.body.append(launch, panel);

  // Turn https://jahwarhar.com/... links and the contact email into links; everything else stays text.
  function addText(node, text) {
    const re = /(https:\/\/(?:www\.)?jahwarhar\.com\/[^\s)<>"']*|jahwarhar@upnm\.edu\.my)/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      node.append(text.slice(last, m.index));
      let url = m[0].replace(/[.,;:]+$/, '');
      const a = document.createElement('a');
      a.textContent = url;
      a.href = url.includes('@') ? 'mailto:' + url + '?cc=jahwarharizuan%40gmail.com' : url;
      node.append(a);
      last = m.index + url.length;
    }
    node.append(text.slice(last));
  }
  function bubble(role, text) {
    const b = el('div', 'cb-msg ' + (role === 'user' ? 'cb-user' : 'cb-bot'));
    addText(b, text);
    body.append(b);
    body.scrollTop = body.scrollHeight;
    return b;
  }
  function render() {
    body.textContent = '';
    bubble('assistant', 'Hello! I can answer questions about Dr J’s research, MSc/PhD supervision, collaboration and services. Hai! Anda juga boleh bertanya dalam Bahasa Melayu.');
    history.forEach(t => bubble(t.role, t.content));
    if (!history.length) {
      const chips = el('div', 'cb-chips');
      ['Can I do a PhD with Dr J?', 'What does Dr J research?', 'How can my company work with Dr J?', 'Bagaimana nak jemput Dr J beri ceramah?'].forEach(q => {
        const c = el('button', '', q); c.type = 'button';
        c.addEventListener('click', () => ask(q));
        chips.append(c);
      });
      body.append(chips);
    }
  }
  let busy = false;
  async function ask(q) {
    q = q.trim().slice(0, 800);
    if (!q || busy) return;
    busy = true; send.disabled = true;
    history.push({ role: 'user', content: q });
    render();
    const wait = bubble('assistant', 'Thinking…');
    wait.classList.add('cb-typing');
    let reply;
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-10) }) });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.reply) reply = data.reply;
      else if (r.status === 429) reply = 'You have sent many messages in a short time. Please try again in a minute.';
      else reply = 'Sorry, the assistant is not available right now. You can email jahwarhar@upnm.edu.my.';
    } catch (e) {
      reply = 'Sorry, the assistant is not available right now. You can email jahwarhar@upnm.edu.my.';
    }
    history.push({ role: 'assistant', content: reply });
    history = history.slice(-20);
    try { sessionStorage.setItem(KEY, JSON.stringify(history)); } catch (e) {}
    busy = false; send.disabled = false;
    render();
  }
  launch.addEventListener('click', () => {
    const open = !panel.classList.contains('open');
    panel.classList.toggle('open', open);
    launch.setAttribute('aria-expanded', String(open));
    if (open) { render(); input.focus(); }
  });
  close.addEventListener('click', () => { panel.classList.remove('open'); launch.setAttribute('aria-expanded', 'false'); launch.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); const q = input.value; input.value = ''; ask(q); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
})();
