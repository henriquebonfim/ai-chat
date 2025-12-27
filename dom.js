const $ = (id) => document.getElementById(id);
const chatBox = $('chat-box'),
  input = $('message-input'),
  btn = $('send-button');
let history = [];

const svg = (d, s = 16) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${d}</svg>`;
const userIcon = svg(
  '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
);
const aiIcon = svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>');

const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  cls && (e.className = cls);
  html && (e.innerHTML = html);
  return e;
};

const addMsg = (role, text) => {
  chatBox.querySelector('.welcome-message')?.remove();
  const isUser = role === 'user';
  const msg = el('div', `message ${isUser ? 'user' : 'ai'}-message`);
  msg.append(
    el('div', 'message-avatar', isUser ? userIcon : aiIcon),
    Object.assign(
      el('div', 'message-content'),
      isUser ? { textContent: text } : { innerHTML: marked.parse(text) }
    )
  );
  chatBox.append(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
};

const loading = (show) => {
  if (!show) return $('loading-indicator')?.remove();
  chatBox.querySelector('.welcome-message')?.remove();
  const ld = el('div', 'loading');
  ld.id = 'loading-indicator';
  ld.append(
    el('div', 'message-avatar', aiIcon),
    el(
      'div',
      'loading-content',
      '<div class="loading-dots"><span></span><span></span><span></span></div>'
    )
  );
  chatBox.append(ld);
  chatBox.scrollTop = chatBox.scrollHeight;
};

const send = async () => {
  const msg = input.value.trim();
  if (!msg) return;
  addMsg('user', msg);
  input.value = '';
  input.style.height = 'auto';
  input.disabled = btn.disabled = true;
  loading(true);

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg, history }),
      signal: AbortSignal.timeout(60000),
    }).then((r) => r.json());

    addMsg('ai', res.error ? 'Sorry, an error occurred.' : res.response);
    if (!res.error) {
      history.push({ role: 'user', content: msg }, { role: 'assistant', content: res.response });
      history = history.slice(-20);
    }
  } catch {
    addMsg('ai', 'Request failed. Please try again.');
  }

  loading(false);
  input.disabled = btn.disabled = false;
  input.focus();
};

input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 200) + 'px';
});
input.addEventListener(
  'keydown',
  (e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), send())
);
btn.addEventListener('click', send);
fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: '!modelinfo' }),
})
  .then((r) => r.json())
  .then((d) => ($('model-name').textContent = d.model || 'AI'))
  .catch(() => {});
