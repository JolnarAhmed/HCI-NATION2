import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react';
import {
  ACC,
  DEFAULT_CAPS,
  DEFAULT_DRAFT,
  DEFAULT_ENTRIES,
  DEFAULT_GALLERY,
  DEFAULT_MANTRA,
  DEFAULT_THEME,
  FONTS,
} from './data';
import { readAsDataURL } from './lib/format';
import { load, save } from './lib/storage';

const Ctx = createContext(null);
export const useDiary = () => useContext(Ctx);

export function DiaryProvider({ children }) {
  const [tab, setTab] = useState(0);
  const [mood, setMood] = useState(0);
  const [shuffle, setShuffle] = useState(0);

  const [entries, setEntries] = useState(() => load('e', DEFAULT_ENTRIES));
  const [sel, setSel] = useState(0);
  const [draft, setDraft] = useState(DEFAULT_DRAFT);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('Text');

  const [gallery, setGallery] = useState(DEFAULT_GALLERY);
  const [gsel, setGsel] = useState(0);
  const [gfilter, setGfilter] = useState('All');
  const [fav, setFav] = useState(0);

  const [caps, setCaps] = useState(() => load('c', DEFAULT_CAPS));
  const [mantra, setMantraState] = useState(() => load('m', DEFAULT_MANTRA));
  const [theme, setTheme] = useState(() => ({ ...DEFAULT_THEME, ...load('th', {}) }));

  const fileRef = useRef(null);

  // Apply theme to <html> before paint so there is no flash.
  useLayoutEffect(() => {
    const r = document.documentElement;
    if (theme.theme === 'meadow' || theme.theme === 'midnight') r.dataset.theme = theme.theme;
    else delete r.dataset.theme;
    r.style.setProperty('--pu', theme.theme === 'midnight' ? '#b79cff' : ACC[theme.acc][1]);
    r.style.setProperty('--hand', FONTS[theme.font][2]);
    r.style.setProperty('--fs', theme.fs + 'px');
  }, [theme]);

  const go = (i) => {
    setTab(i);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ---- entries ---- */
  const newEntry = () => {
    setMode('Text');
    setDraft({ t: '', x: '' });
    setEntries((e) => [{ t: 'Untitled', k: 'Draft', d: 'Just now', p: '', x: '' }, ...e]);
    setSel(0);
    go(1);
  };

  const selectEntry = (i) => {
    const x = entries[i];
    setSel(i);
    setDraft({ t: x.t, x: x.x || x.p || '' });
  };

  const searchEntries = (term) => {
    setQuery(term);
    setFilter('All');
    go(1);
  };

  const sortEntriesNewest = () => {
    const next = [...entries].sort((a, b) => {
      const da = new Date(a.createdAt || a.d || 0).getTime();
      const db = new Date(b.createdAt || b.d || 0).getTime();
      return db - da;
    });
    setEntries(next);
    save('e', next);
  };

  const saveEntry = () => {
    const next = entries.map((x, i) =>
      i === sel
        ? {
            ...x,
            t: draft.t || 'Untitled',
            x: draft.x,
            p: draft.x.slice(0, 40),
            k: x.k === 'Draft' ? 'Text' : x.k,
            d: x.d === 'Just now' ? 'Today' : x.d,
            createdAt: x.createdAt || new Date().toISOString(),
          }
        : x,
    );
    setEntries(next);
    save('e', next);
  };

  const convertToCapsule = (date) => {
    const x = entries[sel];
    const cap = { t: draft.t || x?.t || 'Untitled', u: date, m: draft.x.slice(0, 60) || 'A little note' };
    const nextCaps = [cap, ...caps];
    const nextEntries = entries.filter((_, i) => i !== sel);
    setCaps(nextCaps);
    setEntries(nextEntries);
    setSel(0);
    const first = nextEntries[0];
    setDraft(first ? { t: first.t, x: first.x || first.p || '' } : { t: '', x: '' });
    save('c', nextCaps);
    save('e', nextEntries);
    go(3);
  };

  /* ---- time capsules ---- */
  const sealCapsule = (cap) => {
    const next = [cap, ...caps];
    setCaps(next);
    save('c', next);
  };

  const openCapsule = (i) => {
    const next = caps.map((c, j) => (j === i ? { ...c, u: 'opened', o: c.o || 'OPENED TODAY' } : c));
    setCaps(next);
    save('c', next);
  };

  /* ---- gallery ---- */
  const pickFiles = () => fileRef.current?.click();

  const onFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    const items = [];
    for (const f of files) {
      items.push({
        n: f.name.replace(/\.[^.]+$/, ''),
        src: await readAsDataURL(f),
        v: f.type.startsWith('video') ? '▶︎' : '',
      });
    }
    if (!items.length) return;
    setGallery((g) => [...items, ...g]);
    setGsel(0);
    if (tab !== 2) go(2);
  };

  /* ---- profile / theme ---- */
  const setMantra = (v) => {
    setMantraState(v);
    save('m', v);
  };
  const cycleFav = () => setFav((f) => (f + 1) % gallery.length);
  const patchTheme = (p) => setTheme((t) => ({ ...t, ...p }));
  const saveTheme = () => save('th', theme);

  const value = {
    tab, go,
    mood, setMood,
    shuffle, bumpShuffle: () => setShuffle((s) => s + 1),
    entries, sel, selectEntry, draft, setDraft,
    filter, setFilter, query, setQuery, mode, setMode,
    newEntry, saveEntry, convertToCapsule, searchEntries, sortEntriesNewest,
    gallery, gsel, setGsel, gfilter, setGfilter, fav, cycleFav, pickFiles,
    caps, sealCapsule, openCapsule,
    mantra, setMantra,
    theme, patchTheme, saveTheme,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <input ref={fileRef} type="file" accept="image/*,video/*" multiple hidden onChange={onFiles} />
    </Ctx.Provider>
  );
}
