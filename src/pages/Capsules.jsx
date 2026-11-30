import { useState } from 'react';
import { useModal } from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { daysUntil } from '../lib/format';
import { useDiary } from '../store';

const fmtDate = (iso) =>
  new Date(iso + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function Capsules() {
  const { caps, sealCapsule, openCapsule, pickFiles } = useDiary();
  const { ok, askPassword } = useModal();

  const [name, setName] = useState('A year from this little moment');
  const [msg, setMsg] = useState('Dear future me,\nI hope you kept making room for the little things…');
  const [date, setDate] = useState('2027-06-19');

  const indexed = caps.map((c, i) => ({ c, i }));
  const ready = indexed.filter(({ c }) => c.u === 'ready');
  const sealed = indexed.filter(({ c }) => c.u !== 'ready' && c.u !== 'opened');
  const opened = indexed.filter(({ c }) => c.u === 'opened');

  const open = (i) => {
    const c = caps[i];
    askPassword(() => {
      openCapsule(i);
      ok(
        <>
          <h3 style={{ fontSize: 32 }}>💌 {c.t}</h3>
          <p>{c.b || c.m}</p>
        </>,
      );
    });
  };

  const seal = () => {
    if (!date) return ok('Pick a date first ⏳');
    askPassword(() => sealCapsule({ t: name, u: date, m: msg.slice(0, 60) }));
  };

  return (
    <>
      <PageHeader
        eyebrow="Time capsules / a note through time"
        title="For the you you haven’t met."
        sub="Save a feeling. Seal it with a date. Meet it again someday."
        action={
          <span style={{ color: 'var(--pu)', fontSize: 13 }}>
            {sealed.length} sealed · {ready.length} ready · {opened.length} opened
          </span>
        }
      />

      <div className="g2" style={{ gridTemplateColumns: 'minmax(0,666fr) minmax(0,517fr)' }}>
        <div>
          {ready.map(({ c, i }) => (
            <div key={i} className="cap" style={{ background: '#e8eec2', color: '#352b49' }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="date" style={{ color: '#6950a1' }}>A little delivery from past you</span>
                <h3 style={{ color: '#6950a1', fontSize: 23 }}>Ready to open!</h3>
              </div>
              <h2 style={{ fontSize: 33 }}>{c.t}</h2>
              <div style={{ fontSize: 13, color: '#716778' }}>{c.m} · Ready today</div>
              <p>
                <button className="b p" onClick={() => open(i)}>
                  Open capsule&nbsp; →
                </button>
              </p>
            </div>
          ))}

          {sealed.map(({ c, i }) => (
            <div key={i} className="cap" style={{ background: '#eae0f4', color: '#352b49' }}>
              <span className="date" style={{ color: '#6950a1' }}>🔒 Sealed until {fmtDate(c.u)}</span>
              <h2>{c.t}</h2>
              <p style={{ color: '#716778' }}>{c.m}</p>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <b style={{ color: '#6950a1', fontSize: 12 }}>{daysUntil(c.u)} days to go</b>
                <span style={{ fontSize: 12, color: '#716778' }}>Locked. Worth the wait.</span>
              </div>
            </div>
          ))}

          <div className="row" style={{ justifyContent: 'space-between', margin: '34px 0 14px' }}>
            <h2>Already unwrapped</h2>
            <span className="link" style={{ fontWeight: 400, fontSize: 12 }}>View all {opened.length} →</span>
          </div>
          {opened.map(({ c, i }) => (
            <div key={i} className="cap" style={{ background: '#f7efe5', color: '#352b49' }}>
              <span className="date">{c.o || 'Opened'}</span>
              <h2>{c.t}</h2>
              <p>{c.m}</p>
              <button className="link" style={{ fontSize: 12 }} onClick={() => open(i)}>
                Read again →
              </button>
            </div>
          ))}
        </div>

        <div className="form">
          <h2 style={{ fontSize: 34 }}>A letter to later</h2>
          <p className="sub">A little something for your future self.</p>

          <label>Give it a name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />

          <label>What do you want to remember?</label>
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} />

          <button className="link" style={{ marginTop: 14 }} onClick={pickFiles}>
            + Attach entries, photos, voice or video
          </button>

          <label>Deliver on</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

          <p style={{ fontWeight: 700, fontSize: 14, margin: '20px 0 4px' }}>🔒 Keep it locked until this date.</p>
          <p style={{ fontSize: 12, color: 'var(--mute)', margin: '0 0 20px' }}>You won’t be able to peek once it’s sealed.</p>
          <button className="b p" style={{ width: '100%' }} onClick={seal}>
            Seal my time capsule
          </button>
        </div>
      </div>
    </>
  );
}
