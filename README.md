# ✧ Dear Diary

**A personal digital journal for capturing memories, expressing yourself, and reconnecting with your thoughts.**

Dear Diary is a cozy, customizable journaling application designed to make documenting everyday life feel personal and enjoyable. Whether it's a big milestone, a random thought, a photograph, or a message to your future self, Dear Diary gives you a space to keep it.

The goal is simple: create a little space that feels like yours.

## ✨ Features

### 📝 Journaling
- Create and edit journal entries.
- Browse and search through saved entries.
- Organize entries by date.
- Track your mood and reflect on everyday experiences.
- Use writing prompts when you need a little inspiration.

### 🎙️ Voice Features
- Use the built-in voice assistant to navigate the application and perform supported commands.
- Type commands as an alternative to speaking.
- Use VoiceOS Dictation to dictate journal entries directly into the writing editor.
- Ask for writing prompts, read saved writing aloud, and organize entries using supported voice commands.

### 🖼️ Memory Gallery
- Import photographs and videos.
- Browse your collected memories.
- Filter gallery items by photos and videos.

### 💌 Time Capsules
- Write letters to your future self.
- Choose a future delivery date.
- Seal memories to revisit later.

### 🎨 Personalization
- Choose from different visual themes.
- Customize accent colours.
- Change journal fonts and text sizes.
- Adjust the appearance of your journal pages.

### 🌷 Profile
- View your journaling activity and memory counts.
- Customize your personal mantra.
- Reflect on the little moments you've collected.

## 🛠️ Built With

- **React** – Frontend user interface
- **JavaScript** – Application functionality
- **Vite** – Development server and build tool
- **CSS** – Styling, layouts, and animations
- **Browser Local Storage** – Local persistence for supported application data
- **Web Speech API** – Browser-based voice command recognition
- **VoiceOS** – External system-wide dictation into the journal editor

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (includes npm)
- [Git](https://git-scm.com/) (optional, for cloning the repository)
- [VoiceOS](optional, required for VoiceOS dictation features)

Note: VoiceOS must be downloaded and installed separately. Dear Diary does not include VoiceOS. The built-in browser voice assistant is separate and does not require VoiceOS.

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate into the project directory:

   ```bash
   cd HCI-NATION2
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

   **Windows PowerShell users:** If PowerShell blocks the npm script, use:

   ```powershell
   npm.cmd install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   On Windows PowerShell, you can use:

   ```powershell
   npm.cmd run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173
   ```

### Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🎤 Using Voice Features

### Built-in Voice Assistant

The built-in assistant uses browser speech recognition. For the best compatibility, use Google Chrome or Microsoft Edge and allow microphone access.

Some supported commands include:

| Command | Action |
|---|---|
| "Create a new entry" | Opens a new journal entry |
| "Save this" | Saves the current entry |
| "Open my gallery" | Navigates to the gallery |
| "Find entries about travel" | Searches journal entries |
| "Give me a writing prompt" | Provides a writing prompt |
| "Read my last entry" | Reads available journal writing aloud |
| "Organize my entries" | Sorts entries by date |
| "Change my theme to midnight" | Changes the journal theme |
| "Help" | Lists supported commands |

Typed commands are also available through the assistant input.

### VoiceOS Dictation

VoiceOS Dictation is separate from the built-in browser voice assistant.

To dictate an entry:

1. Open the All Entries page.
2. Open or create a journal entry.
3. Click inside the journal writing area.
4. Start VoiceOS Dictation using your configured shortcut.
5. Speak naturally.
6. Use VoiceOS's Insert/Finish action to insert the transcription.


## 🔒 Current Project Status

Dear Diary is currently a frontend application.

- Application data is stored locally in the browser where supported.
- There is currently no backend, database, or Firebase authentication.
- Data is not synchronized across devices or user accounts.
- The current time-capsule password mechanism is client-side and should not be considered secure storage.
- The native VoiceOS MCP integration is a development scaffold and requires a compatible backend before it can perform authenticated data operations.

These are areas for future development.

## 🌱 Future Plans

- Firebase authentication and individual user accounts.
- MongoDB integration for persistent journal storage.
- Secure, user-specific data management.
- Cloud storage for photos, videos, and audio.
- Secure time capsules with server-enforced unlock dates.
- Expanded VoiceOS commands and deeper application integration.
- Journal export and backup functionality.

---

*Your words. Your memories. Your pace.*

**Dear Diary — a little space to be you.**