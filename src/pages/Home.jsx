import Media from '../components/Media';
import PageHeader from '../components/PageHeader';
import { MOODS } from '../data';
import { today } from '../lib/format';
import { useDiary } from '../store';

const TILTS = [3, -3, 2];

export default function Home() {
  const { go, newEntry, setMode, mood, setMood, shuffle, bumpShuffle, gallery, entries } = useDiary();
  const pics = [0, 1, 2].map((i) => gallery[(i + shuffle) % gallery.length]);

  return (
    <>
      <PageHeader
        eyebrow={today()}
        title="Your life, in little pieces."
        sub="Make yourself at home. There’s no right way to journal."
        action={
          <button className="b" onClick={() => go(5)}>
            ✧&nbsp; Make it yours
          </button>
        }
      />

      <div className="g2" style={{ gridTemplateColumns: 'minmax(0,758fr) minmax(0,420fr)' }}>
        <div className="hello">
          <div className="bar">
            <span>a moment for you.exe</span>
            <b>−□×</b>
          </div>
          <div className="hb">
            <svg className="spark" viewBox="0 0 76 76" fill="none" stroke="#6950a1" strokeWidth="5" strokeLinecap="round">
              <path d="M38 4v20M38 52v20M4 38h20M52 38h20M14 14l14 14M48 48l14 14M62 14L48 28M28 48L14 62" />
              <circle cx="38" cy="38" r="8" fill="#dded9c" stroke="none" />
            </svg>
            <h1>Hello, Mia!</h1>
            <p className="q">What’s taking up space in your head today?</p>
            <p className="s">A big feeling, a tiny win, or absolutely nothing. It all belongs here.</p>
            <div className="row">
              <button className="b p" onClick={newEntry}>
                +&nbsp; Write a little
              </button>
              <button
                className="b w"
                onClick={() => {
                  setMode('Voice');
                  go(1);
                }}
              >
                Record a thought
              </button>
            </div>
          </div>
        </div>

        <div className="sticky">
          <h2>a tiny check-in</h2>
          <p>How’s your inner weather?</p>
          <div className="moods">
            {MOODS.map((m, i) => (
              <div key={m[1]}>
                <button className={i === mood ? 'on' : ''} onClick={() => setMood(i)}>
                  {m[0]}
                </button>
                {m[1]}
              </div>
            ))}
          </div>
          <p style={{ fontSize: 12, marginTop: 24 }}>{MOODS[mood][2]} Saved for today ✓</p>
        </div>
      </div>

      <div className="g2" style={{ marginTop: 40, gridTemplateColumns: 'minmax(0,758fr) minmax(0,420fr)' }}>
        <section>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h2>Little things worth keeping</h2>
              <div className="sub" style={{ fontSize: 12 }}>3 random memories from your gallery</div>
            </div>
            <button className="link" onClick={bumpShuffle}>
              Shuffle ↻
            </button>
          </div>
          <div className="pols">
            {pics.map((p, i) => (
              <div key={i} className="pol" style={{ transform: `rotate(${TILTS[i]}deg)` }}>
                <Media item={p} />
                <i>{p.n}</i>
              </div>
            ))}
          </div>
        </section>

        <section className="recent">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: 29 }}>Last left off…</h2>
            <button className="link" style={{ fontSize: 12 }} onClick={() => go(1)}>
              All entries →
            </button>
          </div>
          {entries.slice(1, 4).map((e, i) => (
            <div key={i} className="rw" onClick={() => go(1)}>
              <small>
                {e.d} · {e.k}
              </small>
              <b>{e.t}</b>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
