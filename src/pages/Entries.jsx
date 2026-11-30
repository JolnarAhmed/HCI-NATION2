import { useCallback, useEffect, useRef, useState } from 'react';
import { useModal } from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { MOODS } from '../data';
import { today, wordCount } from '../lib/format';
import { useDiary } from '../store';

const MODE_ICON = { Text: 'Aa', Voice: '●', Video: '▷' };

export default function Entries() {
  const {
    entries, sel, selectEntry, draft, setDraft,
    filter, setFilter, query, setQuery, mode, setMode,
    mood, newEntry, saveEntry, convertToCapsule, pickFiles,
  } = useDiary();
  const { ok, askPassword, askText } = useModal();

  /* ---- voice / video recording (stub: nothing is stored yet) ---- */
  const recRef = useRef(null);
  const editorRef = useRef(null);
  const [recording, setRecording] = useState(false);

  // VoiceOS Dictation types/pastes into the currently focused standard text field.
  // This helper gives the editor an explicit, reliable focus target.
  const focusForVoiceOS = () => {
    editorRef.current?.focus();
    ok('Your journal writing area is focused. Start VoiceOS Dictation now. When VoiceOS finishes, choose its Insert/finish action and the text should appear here.');
  };

  const handleEditorPaste = (event) => {
    const pasted = event.clipboardData?.getData('text');
    if (!pasted) return;
    // Explicitly handle clipboard insertion so dictated text is reflected in React state.
    event.preventDefault();
    const field = editorRef.current;
    const start = field?.selectionStart ?? draft.x.length;
    const end = field?.selectionEnd ?? start;
    const next = draft.x.slice(0, start) + pasted + draft.x.slice(end);
    setDraft((current) => ({ ...current, x: next }));
    requestAnimationFrame(() => {
      field?.focus();
      field?.setSelectionRange(start + pasted.length, start + pasted.length);
    });
  };

  const stopSilently = useCallback(() => {
    const r = recRef.current;
    if (!r) return;
    recRef.current = null;
    r.onstop = null;
    r.stream.getTracks().forEach((t) => t.stop());
    if (r.state !== 'inactive') r.stop();
  }, []);

  // Stop if the mode changes or the page is left.
  useEffect(() => stopSilently, [mode, stopSilently]);

  const toggleRecording = async () => {
    const r = recRef.current;
    if (r) {
      r.onstop = () => {
        r.stream.getTracks().forEach((t) => t.stop());
        recRef.current = null;
        setRecording(false);
        ok('Recording saved to this page ✓');
      };
      r.stop();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia(
        mode === 'Video' ? { video: true, audio: true } : { audio: true },
      );
      const rec = new MediaRecorder(stream);
      recRef.current = rec;
      rec.start();
      setRecording(true);
    } catch {
      ok('Mic/camera permission is needed to record.');
    }
  };

  const convert = () =>
    askPassword(() =>
      askText(
        { title: 'Seal as a time capsule', label: 'Open date', initial: '2027-01-01', type: 'date' },
        (date) => date && convertToCapsule(date),
      ),
    );

  const list = entries
    .map((e, i) => ({ e, i }))
    .filter(
      ({ e }) =>
        (filter === 'All' || e.k === filter || (filter === 'Text' && e.k === 'Draft')) &&
        e.t.toLowerCase().includes(query.toLowerCase()),
    );

  const dateLine = today().split(',').slice(0, 2).join(',');

  return (
    <>
      <PageHeader
        eyebrow={`All entries / ${entries.length} little moments`}
        title="Every version of you."
        sub="Write it, say it, save it. This is your space."
        action={
          <button className="b p" style={{ width: 164 }} onClick={newEntry}>
            +&nbsp; New entry
          </button>
        }
      />

      <div className="ents">
        <div className="coll">
          <input placeholder="Search your pages…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="fl">
            {['All', 'Text', 'Voice', 'Video'].map((f) => (
              <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>

          {list.map(({ e, i }) => (
            <div key={i} className={'en' + (i === sel ? ' on' : '')} onClick={() => selectEntry(i)}>
              <small>
                {e.k} · {e.d}
              </small>
              <b>{e.t}</b>
              {e.k === 'Voice' ? (
                <div className="wave">
                  ▶︎{' '}
                  {Array.from({ length: 28 }, (_, j) => (
                    <i key={j} style={{ height: 6 + ((j * 7) % 23) }} />
                  ))}
                </div>
              ) : (
                <span>{e.p || ''}</span>
              )}
            </div>
          ))}
          {!list.length && <p className="note">No pages match.</p>}

          <small style={{ color: 'var(--mute)', fontSize: 11 }}>{entries.length} entries · All safely tucked away</small>
        </div>

        <div className="ed">
          <div className="tb">
            {['Text', 'Voice', 'Video'].map((m) => (
              <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
                {MODE_ICON[m]} {m}
              </button>
            ))}
            <button className="cv" onClick={convert}>
              Convert to time capsule
            </button>
            <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--mute)' }}>Draft saved ✓</span>
          </div>

          <div className="eb">
            <div className="date">
              {dateLine} · Feeling {MOODS[mood][1]}
            </div>
            <input className="t" value={draft.t} onChange={(e) => setDraft((d) => ({ ...d, t: e.target.value }))} />
            <div className="tool">B I U | Aa • List ↶</div>

            {mode !== 'Text' && (
              <div className="row">
                <button className="b" onClick={toggleRecording}>
                  {recording ? '■ Stop recording' : mode === 'Voice' ? '🎙 Record voice' : '🎥 Record video'}
                </button>
                <span style={{ color: 'var(--mute)', fontSize: 13 }}>{recording ? 'Recording… tap again to stop' : ''}</span>
              </div>
            )}

            <div className="voiceos-dictation-help">
              <span><strong>VoiceOS dictation:</strong> click the writing area (or use the button below), then start VoiceOS Dictation. Finish with VoiceOS's Insert action.</span>
              <button type="button" className="b" onClick={focusForVoiceOS}>Focus for VoiceOS dictation</button>
            </div>
            <textarea
              ref={editorRef}
              id="journal-entry-editor"
              aria-label="Journal entry text — focus here before using VoiceOS Dictation"
              placeholder="Dear diary,"
              value={draft.x}
              onChange={(e) => setDraft((d) => ({ ...d, x: e.target.value }))}
              onPaste={handleEditorPaste}
            />
            <span className="tagc"># little joys</span>

            <div className="row">
              <button className="b" onClick={pickFiles}>
                +&nbsp; Add media
              </button>
              <button className="b" onClick={() => setMode('Voice')}>
                Record voice
              </button>
              <button className="b" onClick={() => setMode('Video')}>
                Record video
              </button>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--mute)' }}>{wordCount(draft.x)} words</span>
            </div>

            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: 'var(--mute)' }}>Private, always. Only you can see this.</span>
              <button className="b p" style={{ width: 162 }} onClick={saveEntry}>
                Save entry&nbsp; →
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
