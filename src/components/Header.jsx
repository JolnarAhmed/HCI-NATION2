import { useDiary } from '../store';
import { useModal } from './Modal';

const PROMPTS = [
  'What did I write about last week?',
  'Give me a prompt for tonight',
  'Suggest a time capsule idea',
];

export default function Header() {
  const { newEntry } = useDiary();
  const { ok } = useModal();

  const askAI = () =>
    ok(
      <>
        <h3>✧ Ask AI</h3>
        <p>Try: “{PROMPTS[Math.floor(Math.random() * PROMPTS.length)]}”</p>
      </>,
    );

  return (
    <header>
      <h1 className="brand">dear diary</h1>
      <span className="tag">a little space to be you.</span>
      <span className="sp" />
      <button className="ai" onClick={askAI}>
        <span>✧</span>Ask AI
      </button>
      <button className="new" onClick={newEntry}>
        +&nbsp; New entry
      </button>
    </header>
  );
}
