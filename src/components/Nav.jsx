import { TABS } from '../data';
import { useDiary } from '../store';

export default function Nav() {
  const { tab, go } = useDiary();
  return (
    <nav>
      {TABS.map(([name, color], i) => (
        <button key={name} style={{ background: color }} className={i === tab ? 'on' : ''} onClick={() => go(i)}>
          {i === tab ? '•  ' : ''}
          {name}
        </button>
      ))}
    </nav>
  );
}
