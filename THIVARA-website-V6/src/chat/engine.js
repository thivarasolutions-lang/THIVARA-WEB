import {
  INTENTS, LINKS, CHIPS, QUOTE_TRIGGERS, PRICE_WORDS, YES_WORDS, CANCEL_WORDS, SERVICE_CHOICES,
  FALLBACK, FLOW, START_CHIP_IDS, CONTACT, TA_WORDS, EN_WORDS,
} from './knowledge.js';

/* ---------- text helpers ---------- */

// Lowercase, keep letters (any script, so Tamil script works), digits, +, spaces. Hyphens become spaces
// ("Wi-Fi" -> "wi fi"). Simple plural 's' is stripped so "services" matches "service".
const stem = (w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
const tokens = (t) =>
  String(t || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}+\s]|-/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(stem);
export const normalize = (t) => ` ${tokens(t).join(' ')} `;

const has = (norm, key) => norm.includes(normalize(key));

// Typing "wifi problm" or "websit" should still work: allow one typo on longer single words.
function editDistanceAtMostOne(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

// Pre-normalise intent keys once.
const PREP = INTENTS.map((it) => ({
  it,
  keys: [...new Set(it.keys.map(normalize))].map((n) => {
    const words = n.trim().split(' ');
    return { n, words, single: words.length === 1 ? words[0] : null };
  }),
}));

function scoreIntent(norm, toks, p) {
  let s = 0;
  for (const k of p.keys) {
    if (norm.includes(k.n)) s += k.words.length + 0.5;
    else if (k.single && k.single.length >= 6 && toks.some((t) => t.length >= 6 && t[0] === k.single[0] && editDistanceAtMostOne(t, k.single))) s += 1.5;
  }
  return s;
}

function rank(text) {
  const norm = normalize(text);
  const toks = norm.trim().split(' ').filter(Boolean);
  return PREP.map((p) => ({ it: p.it, score: scoreIntent(norm, toks, p) }))
    .filter((r) => r.score >= 1.5)
    .sort((a, b) => b.score - a.score); // stable: earlier intent wins ties
}

export const matchIntent = (text) => (rank(text)[0] || {}).it || null;

const TA_SET = new Set(TA_WORDS);
const EN_SET = new Set(EN_WORDS);
const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/;
// Typical Thanglish verb endings: irukingala, varuveengala, pannuvinga, aaguthu...
const TA_SUFFIX = /(ingala|eengala|veenga|vinga|aaguthu|aagudhu|pannunga|pannanum|mudiyuma)$/;

/** 'en' | 'ta' (Thanglish). Neutral messages ("ok", "Our services") keep the previous language. */
export function detectLang(text, prev = 'en') {
  const s = String(text || '');
  if (TAMIL_SCRIPT.test(s)) return 'ta';
  const toks = s.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
  if (toks.some((t) => TA_SET.has(t) || (t.length >= 6 && TA_SUFFIX.test(t)))) return 'ta';
  const en = toks.filter((t) => EN_SET.has(t)).length;
  if (en >= 2 || (toks.length >= 3 && en >= 1)) return 'en';
  return prev;
}

const clean = (s, max) => String(s || '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

const allIn = (text, words) => {
  const toks = tokens(text);
  const set = new Set(words.flatMap((w) => tokens(w)));
  return toks.length > 0 && toks.every((t) => set.has(t));
};
const isYes = (text) => allIn(text, YES_WORDS);
const isCancel = (text) => allIn(text, CANCEL_WORDS) || /^(cancel|stop|exit|quit|menu|start over|no thanks)$/i.test(String(text).trim());

export const isQuoteRequest = (text) => {
  const norm = normalize(text);
  return QUOTE_TRIGGERS.some((k) => has(norm, k)) && !PRICE_WORDS.some((k) => has(norm, k));
};

export function buildWhatsAppLink(data) {
  const lines = [
    'Hello THIVARA Solutions, I would like a quote.',
    data.doorstep && 'Doorstep support needed: yes',
    data.service && `Service: ${data.service}`,
    data.details && `Details: ${data.details}`,
    data.name && `Name: ${data.name}`,
    data.phone && `Phone: ${data.phone}`,
  ].filter(Boolean);
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}

// 10-digit Indian mobile, with optional +91 / 91 / 0 prefix.
function parsePhone(input) {
  let d = String(input).replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

const chipLabels = (ids = [], lang) => ids.map((id) => CHIPS[id]?.[lang]).filter(Boolean);
const linkObjs = (ids = [], lang) => ids.map((id) => LINKS[id] && { label: LINKS[id].label[lang], href: LINKS[id].href }).filter(Boolean);

const INTENT_CHIP = { web: 'web', ai: 'ai', itsupport: 'it', pc: 'pc', networking: 'network', iot: 'iot', projects: 'projects', doorstep: 'doorstep', pricing: 'price', remote: 'remote' };

const STEP_PROMPT = {
  service: (l) => FLOW.askService[l],
  details: (l) => FLOW.askDetails[l],
  name: (l) => FLOW.askName[l],
  phone: (l) => FLOW.badPhone[l],
};

/**
 * ctx = { flow: null | { name:'quote', step:'service'|'details'|'name'|'phone', data:{} }, lang: 'en'|'ta', offer?: 'quote' }
 * returns { text, chips?, links?, flow, lang, offer?, matched }
 */
export function reply(text, ctx = {}) {
  const input = clean(text, 500);
  const flow = ctx.flow || null;
  const lang = detectLang(input, ctx.lang || 'en');
  const out = (o) => ({ lang, flow: null, matched: true, ...o });

  /* ---- guided quote flow ---- */
  if (flow && flow.name === 'quote') {
    if (isCancel(input)) {
      return out({ text: FLOW.cancelled[lang], chips: chipLabels(START_CHIP_IDS, lang) });
    }
    // A real question in the middle of the form gets answered, and the form stays open.
    if (input.includes('?') && flow.step !== 'name' && flow.step !== 'phone') {
      const hit = matchIntent(input);
      if (hit) {
        return out({
          text: `${hit[lang]}\n\n${FLOW.continueHint[lang]}${STEP_PROMPT[flow.step](lang)}`,
          links: linkObjs(hit.links, lang),
          chips: flow.step === 'service' ? SERVICE_CHOICES[lang] : undefined,
          flow,
        });
      }
    }
    const data = { ...flow.data };
    switch (flow.step) {
      case 'service':
        data.service = input.slice(0, 80);
        return out({ text: FLOW.askDetails[lang], flow: { name: 'quote', step: 'details', data } });
      case 'details':
        data.details = input.slice(0, 300);
        return out({ text: FLOW.askName[lang], flow: { name: 'quote', step: 'name', data } });
      case 'name': {
        if (!/\p{L}{2,}/u.test(input)) return out({ text: FLOW.badName[lang], flow });
        data.name = input.slice(0, 60);
        return out({ text: FLOW.askPhone[lang](data.name), flow: { name: 'quote', step: 'phone', data } });
      }
      case 'phone': {
        const skip = /^skip$/i.test(input);
        const phone = skip ? null : parsePhone(input);
        if (!skip && !phone) return out({ text: FLOW.badPhone[lang], flow });
        if (phone) data.phone = phone;
        return out({
          text: FLOW.done[lang],
          links: [{ label: FLOW.sendLabel[lang], href: buildWhatsAppLink(data) }],
          chips: chipLabels(['services', 'contact'], lang),
        });
      }
      default:
        break;
    }
  }

  /* ---- start the quote flow ---- */
  const wantsQuote =
    isQuoteRequest(input) ||
    (ctx.offer === 'quote' && isYes(input)) ||
    /^(get a quote|book doorstep support)$/i.test(input);
  if (wantsQuote) {
    const doorstep = /doorstep/i.test(input);
    return out({
      text: doorstep ? FLOW.askServiceDoorstep[lang] : FLOW.askService[lang],
      chips: SERVICE_CHOICES[lang],
      flow: { name: 'quote', step: 'service', data: doorstep ? { doorstep: true } : {} },
    });
  }

  /* ---- normal answers ---- */
  const ranked = rank(input);
  if (ranked.length) {
    const best = ranked[0];
    const it = best.it;
    let chips = chipLabels(it.chips, lang);
    // If the message touched a second topic, offer it as a chip.
    const second = ranked[1];
    if (second && second.score >= best.score * 0.8 && INTENT_CHIP[second.it.id]) {
      const label = CHIPS[INTENT_CHIP[second.it.id]][lang];
      if (!chips.includes(label)) chips = [label, ...chips].slice(0, 5);
    }
    return out({ text: it[lang], chips, links: linkObjs(it.links, lang), intent: it.id, offer: it.offer });
  }

  return out({ text: FALLBACK[lang], chips: chipLabels(START_CHIP_IDS, lang), links: linkObjs(['whatsapp'], lang), matched: false });
}
