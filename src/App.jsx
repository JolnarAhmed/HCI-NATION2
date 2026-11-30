import Header from './components/Header';
import VoiceAssistant from './components/VoiceAssistant';
import Nav from './components/Nav';
import Paper from './components/Paper';
import Capsules from './pages/Capsules';
import Customize from './pages/Customize';
import Entries from './pages/Entries';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import Profile from './pages/Profile';
import { useDiary } from './store';

const PAGES = [Home, Entries, Gallery, Capsules, Profile, Customize];

export default function App() {
  const { tab } = useDiary();
  const Page = PAGES[tab];
  return (
    <div className="wrap">
      <Header />
      <VoiceAssistant />
      <Nav />
      <Paper>
        <Page />
      </Paper>
    </div>
  );
}
