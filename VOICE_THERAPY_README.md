# Vyoma VR Therapy with Voice Therapy Integration

This project integrates live AI voice therapy using Google's Gemini API with the existing Vyoma VR therapy platform.

## 🎙️ Voice Therapy Feature

The Voice Therapy feature allows users to have real-time conversations with Vyoma, an empathetic AI therapist, in multiple languages.

### Features:
- **Multi-language Support**: English, Hindi, and Telugu
- **Real-time Audio Processing**: Live voice input and AI-generated responses
- **3D Audio Visualization**: Beautiful interactive orb that responds to audio
- **Voice Selection**: Multiple voice options (English only)
- **Session Reset**: Start fresh conversations anytime

## 📋 Prerequisites

Before running the project, ensure you have:
- Node.js (v16 or higher)
- npm or yarn
- A modern web browser (Chrome, Edge, Firefox, or Safari)
- Microphone access for voice therapy

## 🚀 Setup Instructions

### Step 1: Install Dependencies

```bash
cd HC_01
npm install
```

This will install all required dependencies including:
- `lit` - For web components
- `@google/genai` - For Gemini API integration
- `three` - For 3D visualization
- `typescript` - For TypeScript support

### Step 2: Environment Variables

The `.env` file has already been created with the API key:

```
VITE_GEMINI_API_KEY=AIzaSyDMzep8NxccGCb1amCxAzQfCaAJ_YiwFqQ
VITE_API_URL=http://localhost:5000
```

**IMPORTANT SECURITY NOTE**: 
- ⚠️ Never commit `.env` files to public repositories
- The API key is hardcoded for development only
- For production, use environment variables or secret management systems

### Step 3: Run the Development Server

```bash
npm run dev
```

This will start the Vite development server, typically on `http://localhost:5173`

### Step 4: Access Voice Therapy

1. Navigate to the Vyoma website
2. Log in or sign up
3. Go to "Therapy Sessions"
4. Look for "🎙️ AI Voice Therapy with Vyoma" at the top of the sessions list
5. Click "Start Session"
6. Allow microphone access when prompted
7. Start speaking with Vyoma!

## 🎯 How to Use Voice Therapy

### Getting Started:
1. **Select Language**: Choose from English, Hindi, or Telugu
2. **Select Voice** (English only): Pick from Zephyr, Puck, Charon, Kore, or Fenrir
3. **Click Microphone**: Press the microphone button to start recording
4. **Speak Naturally**: Talk about your feelings, stress, or concerns
5. **Listen**: Vyoma will respond with guidance and relaxation techniques
6. **Reset**: Use the reset button to change settings or start over

### Tips for Best Experience:
- 🎧 Use headphones for better audio quality
- 🤫 Find a quiet environment
- 🗣️ Speak clearly and naturally
- ⏱️ Take your time - there's no rush
- 🔄 Feel free to reset and try different languages

## 🏗️ Project Structure

```
HC_01/
├── src/
│   ├── components/
│   │   ├── VoiceTherapy.jsx          # Main React wrapper for voice therapy
│   │   └── voice-therapy/             # Voice therapy implementation
│   │       ├── LiveAudioComponent.ts  # Lit web component for audio
│   │       ├── visual-3d.ts           # 3D visualization
│   │       ├── utils.ts               # Audio utilities
│   │       ├── analyser.ts            # Audio analysis
│   │       ├── sphere-shader.ts       # Sphere shader
│   │       └── backdrop-shader.ts     # Background shader
│   ├── pages/
│   │   ├── TherapySelection.jsx       # Therapy sessions list (updated)
│   │   └── ...
│   ├── App.jsx                        # Main app with routes (updated)
│   └── vite-env.d.ts                  # Environment variable types
├── .env                               # Environment variables
├── tsconfig.json                      # TypeScript configuration
├── tsconfig.node.json                 # TypeScript node configuration
├── vite.config.js                     # Vite configuration (updated)
└── package.json                       # Dependencies (updated)
```

## 🔧 Technical Details

### Technologies Used:
- **React**: UI framework
- **Lit**: Web components for audio processing
- **Three.js**: 3D visualization
- **Google Gemini API**: AI conversation model
- **Vite**: Build tool and dev server
- **TypeScript**: Type safety for audio components

### How It Works:
1. User clicks microphone button
2. Browser requests microphone access
3. Audio is captured and processed in real-time
4. PCM audio data is encoded and sent to Gemini API
5. AI generates response audio
6. Audio is decoded and played back
7. 3D visualization responds to audio frequencies

### API Model:
- **Model**: `gemini-2.5-flash-native-audio-preview-09-2025`
- **Response Modality**: Audio only
- **System Instruction**: Configured to act as Vyoma, an empathetic therapist
- **Language Support**: Dynamic based on user selection

## 🐛 Troubleshooting

### Microphone Not Working:
- Check browser permissions
- Ensure you're using HTTPS or localhost
- Try a different browser
- Check system microphone settings

### API Key Errors:
- Verify `.env` file exists in HC_01 directory
- Check that `VITE_GEMINI_API_KEY` is set correctly
- Restart the dev server after changing `.env`

### Audio Not Playing:
- Check browser audio permissions
- Ensure system volume is not muted
- Try using headphones
- Check browser console for errors

### Build Errors:
- Run `npm install` again
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version`
- Ensure all dependencies are installed

## 📝 Development Notes

### Adding New Languages:
Edit `LiveAudioComponent.ts` and add to `LANGUAGE_OPTIONS`:
```typescript
const LANGUAGE_OPTIONS = [
  {name: 'English', value: 'en-US'},
  {name: 'Hindi', value: 'hi-IN'},
  {name: 'Telugu', value: 'te-IN'},
  {name: 'Your Language', value: 'xx-XX'},
];
```

### Customizing Vyoma's Personality:
Edit the `systemInstruction` in `LiveAudioComponent.ts`:
```typescript
const systemInstruction = `You are Vyoma, [your custom instructions]`;
```

### Changing Visual Effects:
Modify shaders in:
- `sphere-shader.ts` - For the orb appearance
- `backdrop-shader.ts` - For the background
- `visual-3d.ts` - For animation behavior

## 📄 License

Apache-2.0

## 🙏 Credits

- Audio-orb base implementation from Google's Gemini samples
- Three.js for 3D rendering
- Lit for efficient web components
- Vyoma team for the amazing VR therapy platform

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console logs
3. Ensure all dependencies are installed
4. Verify API key is configured correctly

---

**Ready to help users find peace and manage stress through AI-powered voice therapy! 🎙️✨**
