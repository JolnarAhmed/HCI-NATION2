import { useModal } from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { ACC, FONTS, THEMES } from '../data';
import { useDiary } from '../store';

export default function Customize() {
  const { theme: t, patchTheme, saveTheme } = useDiary();
  const { ok } = useModal();
  const soon = () => ok('Coming soon ✨');
  const stepFont = (d) => patchTheme({ fs: Math.min(20, Math.max(14, t.fs + d)) });

  return (
    <>
      <PageHeader
        eyebrow="Customization & settings / your little world"
        title="Make yourself at home."
        sub="A journal should feel like your favorite notebook."
        action={
          <button
            className="b p"
            style={{ width: 167 }}
            onClick={() => {
              saveTheme();
              ok('Saved. Your journal looks like you now ✓');
            }}
          >
            Save changes
          </button>
        }
      />

      <div className="cu">
        <div>
          <div className="card" style={{ background: 'var(--white)', color: 'var(--ink)' }}>
            <h3>The look &amp; feel</h3>

            <b style={{ fontSize: 14, display: 'block', marginTop: 20 }}>Theme</b>
            <div className="opt">
              {THEMES.map(([k, n]) => (
                <button key={k} className={t.theme === k ? 'on' : ''} onClick={() => patchTheme({ theme: k })}>
                  {n}
                  {t.theme === k ? ' ✓' : ''}
                </button>
              ))}
            </div>

            <b style={{ fontSize: 14 }}>Accent color</b>
            <div className="row" style={{ margin: '12px 0 24px', gap: 17 }}>
              {ACC.map((a, i) => (
                <button key={a[2]} className={'sw' + (t.acc === i ? ' on' : '')} style={{ background: a[0] }} onClick={() => patchTheme({ acc: i })}>
                  {t.acc === i ? '✓' : ''}
                </button>
              ))}
              <span style={{ fontSize: 13, color: 'var(--mute)', marginLeft: 20 }}>{ACC[t.acc][2]}</span>
            </div>

            <b style={{ fontSize: 14 }}>Journal font</b>
            <div className="opt">
              {FONTS.map((f, i) => (
                <button
                  key={f[0]}
                  className={t.font === i ? 'on' : ''}
                  style={{ fontFamily: f[2], fontSize: i ? 18 : 27, minHeight: 53 }}
                  onClick={() => patchTheme({ font: i })}
                >
                  {f[0]}
                  {t.font === i ? ' ✓' : ''}
                </button>
              ))}
            </div>

            <div className="row">
              <b style={{ fontSize: 14 }}>Paper style</b>
              {['Plain', 'Ruled', 'Dot grid'].map((p) => (
                <button key={p} className="link" style={{ fontWeight: 400, fontSize: 14, marginLeft: 14 }} onClick={() => patchTheme({ paper: p })}>
                  {p}
                  {t.paper === p ? ' ✓' : ''}
                </button>
              ))}
            </div>

            <div className="row" style={{ marginTop: 18, fontSize: 12, color: 'var(--mute)' }}>
              Text size: {t.fs} px
              <button className="b" style={{ width: 36, padding: 0 }} onClick={() => stepFont(-1)}>−</button>
              <input type="range" min="14" max="20" value={t.fs} onChange={(e) => patchTheme({ fs: +e.target.value })} />
              <button className="b" style={{ width: 36, padding: 0 }} onClick={() => stepFont(1)}>+</button>
            </div>
          </div>

          <div className="card" style={{ background: '#f3edf8', marginTop: 22, color: '#352b49' }}>
            <h3>The little details</h3>
            <div className="row" style={{ justifyContent: 'space-between', marginTop: 14 }}>
              <div>
                <b style={{ fontSize: 14 }}>Gentle journal reminder</b>
                <div style={{ fontSize: 12, color: '#716778' }}>Every day at 8:30 PM</div>
              </div>
              <button className={'tg' + (t.rem ? '' : ' off')} onClick={() => patchTheme({ rem: !t.rem })} aria-label="Toggle reminder" />
            </div>
          </div>
        </div>

        <div>
          <div className="card" style={{ background: '#e4d8f1', color: '#352b49' }}>
            <span className="date" style={{ color: '#6950a1' }}>Live preview</span>
            <div style={{ background: 'var(--card)', borderRadius: 9, padding: 22, marginTop: 18 }}>
              <h2 style={{ fontSize: 31 }}>dear diary</h2>
              <div style={{ background: '#dded9c', borderRadius: 7, fontSize: 12, fontWeight: 700, padding: '7px 18px', display: 'inline-block', margin: '18px 0 10px' }}>
                Home
              </div>
              <div style={{ background: 'var(--hello)', borderRadius: 9, padding: '14px 16px' }}>
                <h1 style={{ fontSize: 38, margin: 0 }}>Hello, Mia!</h1>
                <p style={{ color: 'var(--mute)', fontSize: 14 }}>A little space to be you.</p>
                <span className="b p" style={{ display: 'inline-block', lineHeight: '42px' }}>+&nbsp; Write a little</span>
              </div>
              <h2 style={{ fontSize: 29, marginTop: 20 }}>Small joys, big feelings.</h2>
              <small style={{ color: 'var(--mute)' }}>Your words. Your colors. Your pace.</small>
            </div>
          </div>

          <div className="card" style={{ background: '#faf3e8', marginTop: 22, color: '#352b49' }}>
            <h3>The practical stuff</h3>
            <div className="lk" onClick={soon}><span>Privacy &amp; app lock</span>→</div>
            <div className="lk" onClick={soon}><span>Storage &amp; backups</span>→</div>
            <small style={{ color: '#716778' }}>1.2 GB of 5 GB used</small>
          </div>
        </div>
      </div>
    </>
  );
}
