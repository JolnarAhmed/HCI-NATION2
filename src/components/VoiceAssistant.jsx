import { useEffect, useRef, useState } from 'react';
import { useDiary } from '../store';
import { useModal } from './Modal';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const PROMPTS = [
  'What is one small moment from today that you want to remember?',
  'What has been taking up the most space in your mind lately?',
  'What is something you handled better than you would have in the past?',
  'What would you like your future self to remember about this season?',
  'What is one thing you are ready to let go of?',
];

const normalize = (value) => value.toLowerCase().replace(/[.!?,]/g, '').trim();

export default function VoiceAssistant() {
  const {
    go, newEntry, saveEntry, searchEntries, patchTheme, saveTheme,
    draft, entries, theme, setDraft, sortEntriesNewest,
  } = useDiary();
  const { ok, askText } = useModal();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [typed, setTyped] = useState('');
  const [supported, setSupported] = useState(Boolean(SpeechRecognition));
  const recognitionRef = useRef(null);

  useEffect(() => () => {
    recognitionRef.current?.stop();
    window.speechSynthesis?.cancel();
  }, []);

  const speak = (message) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  const runCommand = (raw) => {
    const command = normalize(raw);
    if (!command) return;
    setTranscript(raw);

    if (/^(new|create|start|write) (a )?(new )?(journal )?(entry|page|journal entry)$/.test(command) ||
        command.includes('write a journal') || command.includes('new journal entry')) {
      newEntry();
      speak('Your new journal entry is ready.');
      return;
    }
    if (command.includes('save') && (command.includes('entry') || command.includes('this') || command === 'save')) {
      saveEntry();
      speak('Your journal entry has been saved.');
      return;
    }
    const pageCommands = [
      { terms: ['home', 'go home', 'open home'], tab: 0, label: 'Home' },
      { terms: ['entries', 'all entries', 'journal', 'open my journal'], tab: 1, label: 'All entries' },
      { terms: ['gallery', 'open gallery', 'my photos'], tab: 2, label: 'Gallery' },
      { terms: ['capsules', 'time capsules', 'open time capsule'], tab: 3, label: 'Time capsules' },
      { terms: ['profile', 'my profile'], tab: 4, label: 'Profile' },
      { terms: ['customize', 'customise', 'settings', 'preferences'], tab: 5, label: 'Customize' },
    ];
    const page = pageCommands.find((p) => p.terms.some((term) => command === term || command.includes(`open ${term}`)));
    if (page) {
      go(page.tab);
      speak(`Opening ${page.label}.`);
      return;
    }
    const searchMatch = raw.match(/(?:search|find)(?: for)?(?: my)? entries(?: about| containing| with)? (.+)/i);
    if (searchMatch) {
      searchEntries(searchMatch[1].trim());
      speak(`Searching your entries for ${searchMatch[1].trim()}.`);
      return;
    }
    if (command.includes('midnight')) {
      patchTheme({ theme: 'midnight' }); saveTheme(); speak('Your theme is now Midnight ink.'); return;
    }
    if (command.includes('meadow')) {
      patchTheme({ theme: 'meadow' }); saveTheme(); speak('Your theme is now Soft meadow.'); return;
    }
    if (command.includes('daydream') || command.includes('lilac')) {
      patchTheme({ theme: 'daydream' }); saveTheme(); speak('Your theme is now Y2K daydream.'); return;
    }
    if (command.includes('writing prompt') || command.includes('what should i write') || command.includes('brainstorm')) {
      const prompt = PROMPTS[Math.floor(Math.random() * PROMPTS.length)];
      ok(<> <h3>✧ A little writing prompt</h3><p>{prompt}</p></>);
      speak(prompt);
      return;
    }
    if (command.includes('read') && (command.includes('last') || command.includes('recent') || command.includes('this'))) {
      const text = draft.x || entries[0]?.x || entries[0]?.p;
      if (text) speak(text);
      else speak('There is no saved writing to read yet.');
      return;
    }
    if (command.includes('organize') || command.includes('organise')) {
      sortEntriesNewest();
      go(1);
      speak('I sorted your entries by date. You can search them from the entries page.');
      return;
    }
    if (command.includes('time capsule') || command.includes('capsule')) {
      go(3);
      speak('I opened your time capsules. Review the message and date, then authenticate before sealing it.');
      ok('Your time-capsule page is open. Review the delivery date and authenticate before sealing. Voice commands cannot bypass the capsule lock.');
      return;
    }
    if (command.includes('help') || command.includes('what can you do')) {
      const help = 'Try: create a new entry, save this, open my gallery, find entries about travel, give me a writing prompt, read my last entry, organize my entries, or change my theme to midnight.';
      ok(help); speak(help); return;
    }
    speak("I didn't recognize that command. Say help to hear examples.");
    ok(<>I didn't recognize that command. Try <b>help</b> for examples.</>);
  };

  const startListening = () => {
    if (!SpeechRecognition) {
      setSupported(false);
      ok('Voice recognition is not available in this browser. Try Microsoft Edge or Google Chrome on a secure connection, or type a command in the assistant field.');
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = navigator.language || 'en-US';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      let finalText = '';
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const part = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += part;
        else interim += part;
      }
      setTranscript(finalText || interim);
      if (finalText.trim()) runCommand(finalText.trim());
    };
    recognition.onerror = (event) => {
      setListening(false);
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        ok(`Voice recognition error: ${event.error}. Check microphone permission and try again.`);
      }
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      setListening(false);
      ok('The microphone could not start. Check browser microphone permissions.');
    }
  };

  return (
    <section className="voice-assistant" aria-label="Voice assistant">
      <div className="voice-head">
        <div>
          <strong>✧ Dear Diary voice</strong>
          <small>{listening ? 'Listening… speak a command' : supported ? 'Voice commands for your journal' : 'Voice input unavailable — use typed commands'}</small>
        </div>
        <button className={`voice-mic${listening ? ' active' : ''}`} onClick={startListening} aria-label={listening ? 'Stop listening' : 'Start voice command'}>
          {listening ? '■' : '🎙'}
        </button>
      </div>
      <div className="voice-controls">
        <input
          aria-label="Type a voice command"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && typed.trim()) {
              runCommand(typed);
              setTyped('');
            }
          }}
          placeholder="Try “open my gallery” or “give me a prompt”…"
        />
        <button className="b p" onClick={() => { if (typed.trim()) { runCommand(typed); setTyped(''); } }}>Go</button>
      </div>
      {transcript && <small className="voice-transcript">Heard: “{transcript}”</small>}
      <small className="voice-foot">Works in supported browsers on Mac and Windows. Microphone access requires HTTPS or localhost.</small>
    </section>
  );
}
