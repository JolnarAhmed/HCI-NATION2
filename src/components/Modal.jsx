import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { load, save } from '../lib/storage';

const Ctx = createContext(null);
export const useModal = () => useContext(Ctx);

function PasswordForm({ done, close }) {
  const stored = load('pw', '');
  const [value, setValue] = useState('');
  const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!stored) {
      if (value.length < 3) return setErr('At least 3 characters');
      save('pw', value);
    } else if (value !== stored) {
      return setErr('Hmm, wrong password 🔒');
    }
    close();
    done();
  };

  return (
    <form onSubmit={submit}>
      <h3>🔒 {stored ? 'Enter your password' : 'Create a capsule password'}</h3>
      <input type="password" autoFocus value={value} onChange={(e) => setValue(e.target.value)} placeholder="password" />
      <small>{err}</small>
      <p>
        <button type="submit" className="b p">Unlock</button>{' '}
        <button type="button" className="b" onClick={close}>cancel</button>
      </p>
    </form>
  );
}

function TextForm({ opts, done, close }) {
  const [value, setValue] = useState(opts.initial ?? '');
  const submit = (e) => {
    e.preventDefault();
    close();
    done(value);
  };
  return (
    <form onSubmit={submit}>
      <h3>{opts.title}</h3>
      <label style={{ fontSize: 13, color: 'var(--mute)' }}>{opts.label}</label>
      <input type={opts.type || 'text'} autoFocus value={value} onChange={(e) => setValue(e.target.value)} />
      <p>
        <button type="submit" className="b p">Save</button>{' '}
        <button type="button" className="b" onClick={close}>cancel</button>
      </p>
    </form>
  );
}

export function ModalProvider({ children }) {
  const [m, setM] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (m && !d.open) d.showModal();
    if (!m && d.open) d.close();
  }, [m]);

  const api = useMemo(
    () => ({
      ok: (content) => setM({ kind: 'ok', content }),
      askPassword: (done) => setM({ kind: 'pw', done }),
      askText: (opts, done) => setM({ kind: 'text', opts, done }),
    }),
    [],
  );
  const close = () => setM(null);

  return (
    <Ctx.Provider value={api}>
      {children}
      <dialog ref={ref} onClose={close}>
        {m?.kind === 'ok' && (
          <>
            <div>{m.content}</div>
            <p><button className="b" onClick={close}>ok</button></p>
          </>
        )}
        {m?.kind === 'pw' && <PasswordForm done={m.done} close={close} />}
        {m?.kind === 'text' && <TextForm opts={m.opts} done={m.done} close={close} />}
      </dialog>
    </Ctx.Provider>
  );
}
