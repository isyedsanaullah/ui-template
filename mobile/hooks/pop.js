const KINDS = {
  added: '#0f6b4f',
  deleted: '#dc2626',
  downloaded: '#3649a8',
  info: '#3649a8',
  error: '#dc2626',
  draft: '#a9581a',
};

let seq = 0;
const listeners = new Set();

function push(kind, text) {
  if (!text) return;
  const item = {
    id: ++seq,
    kind,
    color: KINDS[kind] || KINDS.added,
    text,
  };
  listeners.forEach((fn) => fn(item));
}

export function subscribePop(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Phone 3D toast publisher (`pop.added('Saved')`, `pop.deleted(...)`, `pop.downloaded(...)`, `pop.error(...)`).
 * Kept separate from PopToast.jsx so Vite Fast Refresh never reloads listeners.
 */
export const pop = {
  added: (text) => push('added', text),
  deleted: (text) => push('deleted', text),
  downloaded: (text) => push('downloaded', text),
  info: (text) => push('info', text),
  error: (text) => push('error', text),
  draft: (text) => push('draft', text),
};
