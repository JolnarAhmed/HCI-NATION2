import { useModal } from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { useDiary } from '../store';

const JOURNALED_DAYS = [1, 4, 6, 9, 12, 15, 17, 18, 19];
const STATS = [
  ['#eae0f4', 'journal entries'],
  ['#f5ddca', 'gallery memories'],
  ['#e8eec2', 'time capsules'],
];

export default function Profile() {
  const { gallery, fav, cycleFav, entries, caps, mantra, setMantra } = useDiary();
  const { ok, askText } = useModal();
  const f = gallery[fav];
  const counts = [entries.length, gallery.length, caps.length];
  const soon = () => ok('Coming soon ✨');

  return (
    <>
      <PageHeader
        eyebrow="Profile / the person behind the pages"
        title="A little more you."
        sub="Not a highlight reel. Just a human, being."
        action={
          <button className="b" style={{ width: 154 }} onClick={soon}>
            Edit my space
          </button>
        }
      />

      <div className="pr">
        <div>
          <div className="fav">
            {f.src ? (
              <img src={f.src} alt={f.n} style={{ width: 253, height: 245, objectFit: 'cover', borderRadius: 7 }} />
            ) : (
              <div className="ph" style={{ background: f.g }} />
            )}
            <div style={{ flex: 1, minWidth: 240 }}>
              <div className="date" style={{ color: '#6950a1', marginTop: 10 }}>My words to live by</div>
              <h1 style={{ fontSize: 43, margin: '18px 0 10px', lineHeight: 1.4 }}>{mantra}</h1>
              <p style={{ color: '#716778', fontSize: 14 }}>A reminder I’m choosing to come back to.</p>
              <div className="row" style={{ marginTop: 20 }}>
                <button
                  className="b w"
                  style={{ color: '#352b49' }}
                  onClick={() =>
                    askText({ title: 'Your mantra', label: 'Words to live by', initial: mantra }, (v) => v && setMantra(v))
                  }
                >
                  Edit mantra
                </button>
                <button className="b w" style={{ color: '#352b49' }} onClick={cycleFav}>
                  Change favorite photo
                </button>
              </div>
            </div>
          </div>

          <div className="stats">
            {STATS.map(([bg, label], i) => (
              <div key={label} className="stat" style={{ background: bg }}>
                <b>{counts[i]}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 31, marginBottom: 16 }}>On my pages lately</h2>
          <div className="g2" style={{ gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="card" style={{ background: '#e8eec2', color: '#352b49', borderRadius: 9 }}>
              <div className="date">Something I’m learning</div>
              <h2 style={{ fontSize: 28, margin: '14px 0' }}>Slow is a perfectly good pace.</h2>
              <small style={{ color: '#6950a1' }}>From your journal ↗</small>
            </div>
            <div className="card" style={{ background: '#f6dcce', color: '#352b49', borderRadius: 9 }}>
              <div className="date">A line I want to keep</div>
              <h2 style={{ fontSize: 28, margin: '14px 0' }}>“There is still so much to notice.”</h2>
              <small style={{ color: '#6950a1' }}>From your journal ↗</small>
            </div>
          </div>
        </div>

        <div>
          <div className="card" style={{ background: '#faf3e8', color: '#352b49' }}>
            <h2>Showing up, your way.</h2>
            <div className="date" style={{ marginTop: 22 }}>May 2025</div>
            <div className="cal" style={{ gridTemplateColumns: 'repeat(7,1fr)', margin: '8px 0' }}>
              {'MTWTFSS'.split('').map((d, i) => (
                <span key={i} style={{ fontSize: 12, color: '#716778' }}>{d}</span>
              ))}
              {[0, 1, 2].map((i) => (
                <span key={'blank' + i} />
              ))}
              {Array.from({ length: 31 }, (_, i) => (
                <i key={i} className={JOURNALED_DAYS.includes(i + 1) ? 'd' : ''}>{i + 1}</i>
              ))}
            </div>
            <small style={{ color: '#716778' }}>No streaks. No catching up. Just you.</small>
          </div>

          <div className="card" style={{ background: 'var(--soft)', marginTop: 22 }}>
            <h2>Just between us.</h2>
            <p>
              Your profile and entries are private.
              <br />
              There’s no feed and no follower count.
            </p>
            <div className="lk" onClick={soon}>
              <span>Account &amp; privacy</span>→
            </div>
            <div className="lk" onClick={soon}>
              <span>Export my journal</span>↓
            </div>
            <small style={{ color: 'var(--mute)' }}>Every messy, lovely version belongs here.</small>
          </div>
        </div>
      </div>
    </>
  );
}
