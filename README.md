# MP4 to MP3 Converter & Streamer

A full-stack mobile application built with **React Native (Expo)** and **Node.js (Fastify)** that allows users to select local MP4 videos, convert them to MP3 via a cloud API, and stream the resulting audio directly within the app.

## 🚀 Features

- **File Selection:** Pick MP4 files directly from your device using `expo-document-picker`.
- **Cloud Conversion:** Fast and reliable conversion powered by the **CloudConvert API**.
- **Real-time Streaming:** No need to wait for long downloads. The app streams the MP3 URL directly using `expo-av`.
- **Audio Controls:** Full playback control including Play/Pause and a seekable progress slider.
- **Clean Architecture:** Refactored using Custom Hooks and modular components for high maintainability and scalability.

---

## 🛠️ Technologies

### Frontend (Mobile)
- **React Native / Expo (SDK 52/54)**
- **Expo Router:** File-based routing for seamless navigation.
- **Expo AV:** High-performance audio playback and streaming.
- **TypeScript:** Type-safe development for better code quality.
- **React Hooks:** Clean state management and logic separation.

### Backend (Server)
- **Node.js / Fastify:** High-performance, low-overhead web framework.
- **CloudConvert API:** Professional-grade media conversion service.
- **Axios:** For handling external API requests and polling.

---

## 🏗️ Project Structure

```text
├── backend/
│   ├── src/
│   │   ├── routes/          # API Route definitions
│   │   ├── services/        # CloudConvert integration logic
│   │   └── server.ts        # Fastify server initialization
│   └── .env                 # API Keys (Ignored by Git)
├── src/
│   ├── components/          # Reusable UI components (AudioPlayer)
│   ├── hooks/               # Custom Hooks (useAudioPlayer)
│   ├── services/            # API & File System logic
│   ├── screens/             # Main application screens
│   └── styles/              # Global and component styles
└── app/                     # Expo Router entry points
```

---

## ⚙️ Setup & Installation

### 1. Prerequisites
- Node.js (v18 or higher)
- Expo Go app installed on your physical device (Android/iOS)
- A CloudConvert API Key (https://cloudconvert.com)

### 2. Backend Configuration

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend root:

```env
CLOUDCONVERT_API_KEY=your_api_key_here
```

Start the server:

```bash
npm run dev
```

### 3. Frontend Configuration

Navigate to the project root:

```bash
cd ..
```

Install dependencies:

```bash
npm install
```

Update your local IP address:

Open `src/services/convertAPI.ts` and change `API_URL` to your computer's local IP address (for example):

```ts
const API_URL = "http://192.168.x.x:3333";
```

Start the app:

```bash
npx expo start -c
```

---

## 📖 How to Use

1. Ensure your mobile device and computer are on the same Wi-Fi network.
2. Scan the QR code shown in the terminal using the Expo Go app.
3. Click on **Select & Convert**.
4. Choose an MP4 file from your device's storage.
5. Wait for the conversion process to complete.
6. Once the audio player appears, use the Play/Pause button and the slider to listen to your converted audio.

---

## 🛡️ Security & Best Practices

- **Environment Variables:** Sensitive API keys are managed via `.env` and are excluded from version control.
- **File Cleanup:** The backend automatically deletes temporary video files after processing to save disk space.
- **Resource Management:** Audio resources are unloaded from memory using `unloadAsync` when the component is unmounted, preventing memory leaks.
- **Modularization:** Business logic is decoupled from the UI using custom React Hooks.
