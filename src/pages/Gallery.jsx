import Media from '../components/Media';
import { useModal } from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { useDiary } from '../store';

export default function Gallery() {
  const { gallery, gsel, setGsel, gfilter, setGfilter, pickFiles, newEntry } = useDiary();
  const { ok } = useModal();

  const items = gallery
    .map((g, i) => ({ g, i }))
    .filter(({ g }) => gfilter === 'All' || (gfilter === 'Videos' ? g.v : !g.v));
  const selected = gallery[gsel] || gallery[0];
  const counts = {
    All: gallery.length,
    Photos: gallery.filter((g) => !g.v).length,
    Videos: gallery.filter((g) => g.v).length,
  };

  return (
    <>
      <PageHeader
        eyebrow={`Gallery / ${gallery.length} collected memories`}
        title="Proof that you were here."
        sub="The blurry ones count, too."
        action={
          <button className="b p" style={{ width: 198 }} onClick={pickFiles}>
            ↑&nbsp; Import memories
          </button>
        }
      />

      <div className="drop" onClick={pickFiles}>
        <div>
          <b>+&nbsp; Drop your photos &amp; videos here</b>
          <div style={{ fontSize: 12, color: 'var(--mute)', marginTop: 6 }}>
            JPG, PNG, HEIC, MP4 or MOV · Up to 500 MB each
          </div>
        </div>
        <span className="link">Browse device →</span>
      </div>

      <div className="tabs2">
        {['All', 'Photos', 'Videos'].map((f) => (
          <button key={f} className="link" style={{ fontSize: 14, opacity: gfilter === f ? 1 : 0.6 }} onClick={() => setGfilter(f)}>
            {f} {counts[f]}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', color: 'var(--mute)', fontWeight: 400, fontSize: 13 }}>May 2025 ↓</span>
      </div>

      <div className="gal">
        <div className="gg">
          {items.map(({ g, i }) => (
            <div key={i} className={'gi' + (i === gsel ? ' on' : '')} onClick={() => setGsel(i)}>
              <Media item={g} />
              {g.v && <span className="dur">▶︎ {g.v}</span>}
              <i>{g.n}</i>
            </div>
          ))}
        </div>

        <div className="view">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="date">Take a closer look</span>
            <button className="link" style={{ fontSize: 23, color: '#716778' }} onClick={() => setGsel(0)}>
              ×
            </button>
          </div>
          <div style={{ margin: '16px 0' }}>
            <Media item={selected} controls />
          </div>
          <h2 style={{ fontSize: 34 }}>{selected.n}</h2>
          <div style={{ fontSize: 12, color: '#716778', margin: '10px 0' }}>
            May 12, 2025 · {selected.v ? 'Video' : 'Photo'} · 2.4 MB
          </div>
          <p style={{ fontSize: 15 }}>A pocket-sized piece of the coast. I wish I could bottle how the air smelled.</p>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <button className="b p" onClick={newEntry}>
              Add to an entry
            </button>
            <button className="link" style={{ fontWeight: 400 }} onClick={() => ok('Coming soon ✨')}>
              Download ↓
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
