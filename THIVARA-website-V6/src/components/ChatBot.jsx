import React, { useCallback, useEffect, useRef, useState } from 'react';
import { reply } from '../chat/engine.js';
import { GREETING, START_CHIP_IDS, CHIPS, FALLBACK, LINKS, UI } from '../chat/knowledge.js';

const STORE_KEY = 'thivara-chat-v2';
const AI_ENDPOINT = '/api/chat';

const loadSaved = () => {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const TILES = [
  { id: 'services', icon: '🛠️' },
  { id: 'doorstep', icon: '🏠' },
  { id: 'quote', icon: '💬' },
  { id: 'projects', icon: '🚀' },
  { id: 'contact', icon: '📞', wide: true },
];

const SWITCHED = {
  en: "Sure, I'll reply in English from now on.",
  ta: 'Seri, ini Thanglish-la reply panren. English-la kelunga-na adhulayum pesalaam.',
};

const chipsFor = (lang) => START_CHIP_IDS.map((id) => CHIPS[id][lang]);
const first = (lang = 'en') => [{ id: 1, from: 'bot', text: GREETING[lang], chips: chipsFor(lang) }];

// The AI sometimes adds markdown; the chat shows plain text only.
const plain = (t) => String(t).replace(/[*_`#>]+/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, 700);

/** Turn plain text into React nodes: keeps line breaks and makes URLs / emails clickable. */
function renderText(text) {
  return text.split('\n').map((line, i) => (
    <React.Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </React.Fragment>
  ));
}

async function askAI(history, lang) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(AI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history, lang }),
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.reply === 'string' && data.reply.trim() ? plain(data.reply) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

export default function ChatBot() {
  const saved = useRef(loadSaved()).current;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(saved?.messages?.length ? saved.messages : first(saved?.lang === 'ta' ? 'ta' : 'en'));
  const [flow, setFlow] = useState(saved?.flow || null);
  const [lang, setLang] = useState(saved?.lang === 'ta' ? 'ta' : 'en');
  const [offer, setOffer] = useState(null);
  const t = UI[lang];
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(!saved);
  const [big, setBig] = useState(false);
  const panelRef = useRef(null);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const idRef = useRef(Math.max(1, ...(saved?.messages || []).map((m) => m.id || 0)) + 1);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ messages: messages.slice(-40), flow, lang }));
    } catch {
      /* storage unavailable: ignore */
    }
  }, [messages, flow, lang]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return undefined;
    setUnread(false);
    const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 250);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const prev = document.body.style.overflow;
    if (isMobile) document.body.style.overflow = 'hidden';
    // Keep the window exactly as tall as the visible area, even with the phone keyboard open.
    const vv = window.visualViewport;
    const fit = () => {
      if (!panelRef.current || !vv || !isMobile) return;
      panelRef.current.style.setProperty('--tv-vh', `${vv.height}px`);
      panelRef.current.style.top = `${vv.offsetTop}px`;
      if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    };
    if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit(); }
    return () => {
      if (vv) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); }
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const push = useCallback((msg) => {
    setMessages((m) => [...m, { id: idRef.current++, ...msg }]);
  }, []);

  const send = useCallback(
    async (raw) => {
      const text = String(raw || '').trim().slice(0, 500);
      if (!text || typing) return;
      setInput('');
      push({ from: 'user', text });
      setTyping(true);

      const r = reply(text, { flow, lang, offer });
      let out = r;

      // Unknown question outside a guided flow: try the optional AI endpoint, else use the rule-based fallback.
      if (!r.matched && !flow) {
        const history = [...messages, { from: 'user', text }]
          .filter((m) => m.text)
          .slice(-8)
          .map((m) => ({ role: m.from === 'user' ? 'user' : 'assistant', content: m.text.slice(0, 500) }));
        const ai = await askAI(history, r.lang);
        if (ai) {
          out = {
            ...r,
            text: ai,
            chips: [CHIPS.services[r.lang], CHIPS.quote[r.lang], CHIPS.contact[r.lang]],
            links: [{ label: LINKS.whatsapp.label[r.lang], href: LINKS.whatsapp.href }],
          };
        }
      } else {
        await new Promise((res) => setTimeout(res, 350 + Math.min(500, (r.text || '').length * 2)));
      }

      setLang(out.lang || lang);
      setOffer(out.offer || null);
      setFlow(out.flow || null);
      setTyping(false);
      push({ from: 'bot', text: out.text || FALLBACK[out.lang || lang], chips: out.chips, links: out.links });
    },
    [flow, lang, offer, messages, push, typing]
  );

  const toggleLang = () => {
    const next = lang === 'en' ? 'ta' : 'en';
    setLang(next);
    setOffer(null);
    if (messages.length === 1) setMessages(first(next));
    else push({ from: 'bot', text: SWITCHED[next], chips: chipsFor(next) });
  };

  const lastBot = [...messages].reverse().find((m) => m.from === 'bot');

  const reset = () => {
    setMessages(first(lang));
    setFlow(null);
    setOffer(null);
    idRef.current = 2;
  };

  return (
    <div className="tv-chat">
      {!open && (
        <button type="button" className="tv-chat-fab" onClick={() => setOpen(true)} aria-label="Open chat assistant">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.5 8.5 0 1 1 21 11.5z" />
          </svg>
          <span className="tv-chat-fab-label">Chat with us</span>
          {unread && <span className="tv-chat-dot" aria-hidden="true" />}
        </button>
      )}

      {open && (
        <div ref={panelRef} className={`tv-chat-panel ${big ? 'is-big' : ''}`} role="dialog" aria-label="THIVARA Solutions chat assistant" aria-modal="false">
          <header className="tv-chat-head">
            <img src="/logo-mark.webp" alt="" width="36" height="36" />
            <div className="tv-chat-title">
              <strong>THIVARA Assistant</strong>
              <span><i aria-hidden="true" /> {t.status}</span>
            </div>
            <button type="button" className="tv-chat-x tv-lang" onClick={toggleLang} aria-label={t.langTitle} title={t.langTitle}>{t.langBtn}</button>
            <button type="button" className="tv-chat-x tv-expand" onClick={() => setBig((b) => !b)} aria-label={big ? 'Make chat smaller' : 'Make chat bigger'} title={big ? 'Smaller' : 'Bigger'}>{big ? '⤡' : '⤢'}</button>
            <button type="button" className="tv-chat-x" onClick={reset} aria-label="Start a new chat" title="New chat">↺</button>
            <button type="button" className="tv-chat-x" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </header>

          <div className="tv-chat-log" ref={logRef} role="log" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`tv-msg ${m.from}`}>
                <div className="tv-bubble">{renderText(m.text)}</div>
                {m.links && m.links.length > 0 && (
                  <div className="tv-msg-links">
                    {m.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="tv-link-btn"
                        {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        onClick={() => l.href.startsWith('#') && setOpen(false)}
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {messages.length === 1 && !typing && (
              <div className="tv-welcome" aria-label="Quick start">
                {TILES.map((tile) => (
                  <button key={tile.id} type="button" className={`tv-tile ${tile.wide ? 'wide' : ''}`} onClick={() => send(CHIPS[tile.id][lang])}>
                    <span className="tv-ico" aria-hidden="true">{tile.icon}</span>
                    {CHIPS[tile.id][lang]}
                    <small>{t.tiles[tile.id]}</small>
                  </button>
                ))}
              </div>
            )}
            {typing && (
              <div className="tv-msg bot" aria-label="Assistant is typing">
                <div className="tv-bubble tv-typing"><span /><span /><span /></div>
              </div>
            )}
          </div>

          {!typing && messages.length > 1 && lastBot && lastBot.chips && lastBot.chips.length > 0 && messages[messages.length - 1] === lastBot && (
            <div className="tv-chips" aria-label="Quick replies">
              {lastBot.chips.map((c) => (
                <button key={c} type="button" onClick={() => send(c)}>{c}</button>
              ))}
            </div>
          )}

          <form
            className="tv-chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={flow ? t.placeholderFlow : t.placeholder}
              maxLength={500}
              aria-label="Type your message"
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" disabled={!input.trim() || typing} aria-label="Send message">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 14-7-5 14-2.5-5.5z" /></svg>
            </button>
          </form>
          <p className="tv-chat-note">{t.note} <a href="https://wa.me/919445982865" target="_blank" rel="noopener noreferrer">{t.noteLink}</a>.</p>
        </div>
      )}
    </div>
  );
}
