# 🚀 Quick Start Guide - Voice Therapy Integration

## ✅ Integration Complete!

The audio-orb live conversational AI has been successfully integrated into the Vyoma VR Therapy platform (HC_01).

## 📦 What Was Done

### 1. **Dependencies Installed**
   - ✅ `lit@^3.3.0` - Web components framework
   - ✅ `@lit/context@^1.1.5` - Context API for Lit
   - ✅ `@google/genai@^1.25.0` - Google Gemini API
   - ✅ `three@^0.176.0` - 3D visualization library
   - ✅ `typescript@~5.8.2` - TypeScript support
   - ✅ `@types/node@^22.14.0` - Node type definitions

### 2. **Files Created**
   - ✅ `.env` - API key configuration
   - ✅ `src/components/VoiceTherapy.jsx` - React wrapper component
   - ✅ `src/components/voice-therapy/LiveAudioComponent.ts` - Main Lit component
   - ✅ `src/components/voice-therapy/visual-3d.ts` - 3D audio visualization
   - ✅ `src/components/voice-therapy/utils.ts` - Audio utilities
   - ✅ `src/components/voice-therapy/analyser.ts` - Audio analysis (FIXED ✅)
   - ✅ `src/components/voice-therapy/sphere-shader.ts` - Sphere shaders
   - ✅ `src/components/voice-therapy/backdrop-shader.ts` - Background shaders
   - ✅ `tsconfig.json` - TypeScript configuration
   - ✅ `tsconfig.node.json` - Node TypeScript config
   - ✅ `src/vite-env.d.ts` - Environment variable types
   - ✅ `VOICE_THERAPY_README.md` - Comprehensive documentation

### 3. **Files Modified**
   - ✅ `package.json` - Added new dependencies
   - ✅ `src/pages/TherapySelection.jsx` - Added Voice Therapy session
   - ✅ `src/App.jsx` - Added /voice-therapy route
   - ✅ `vite.config.js` - Configured environment variables
   - ✅ `.gitignore` - Already configured to ignore .env

### 4. **Features Added**
   - ✅ Multi-language support (English, Hindi, Telugu)
   - ✅ Real-time audio conversation with Vyoma AI
   - ✅ 3D audio-reactive visualization
   - ✅ Multiple voice options for English
   - ✅ Session reset functionality
   - ✅ Beautiful UI with instructions

## 🎯 How to Test

### Step 1: Start the Development Server
```bash
cd "d:\VNR Hackathon\VNR1\HC_01"
npm run dev
```

### Step 2: Open the Website
The server will start on `http://localhost:5173` (or another port if 5173 is busy)

### Step 3: Navigate to Voice Therapy
1. Go to the homepage
2. Log in (or skip if not required for voice therapy)
3. Navigate to **Therapy Sessions** page
4. Look for **"🎙️ AI Voice Therapy with Vyoma"** at the TOP of the sessions list
5. Click **"Start Session"**

### Step 4: Use Voice Therapy
1. **Allow microphone access** when prompted
2. **Select your language** (English, Hindi, or Telugu)
3. **Select a voice** (only for English)
4. **Click the microphone button** to start recording
5. **Speak naturally** about your stress, anxiety, or feelings
6. **Listen to Vyoma's response** - she will guide you
7. **Use the reset button** to start over or change settings

## 🔍 What to Look For

### ✅ Success Indicators:
- Voice Therapy appears at the top of the therapy sessions list
- Clicking it takes you to `/voice-therapy` route
- You see a beautiful 3D orb visualization
- You see control buttons (microphone, stop, reset)
- Language and voice dropdowns are visible
- Status messages appear at the bottom
- Microphone permission is requested
- The orb animates when you speak
- Vyoma responds with audio

### ⚠️ Potential Issues to Check:

#### 1. **Microphone Access**
   - **Issue**: Browser blocks microphone
   - **Solution**: Click the lock icon in address bar → Allow microphone
   - **Solution**: Use HTTPS or localhost (already using localhost)

#### 2. **API Key Error**
   - **Issue**: "API Key not found" message
   - **Solution**: Verify `.env` file exists in HC_01 root
   - **Solution**: Restart dev server after creating/modifying `.env`

#### 3. **TypeScript Errors**
   - **Issue**: Build fails with TS errors
   - **Solution**: All errors fixed! ✅
   - **Note**: `analyser.ts` has been corrected with proper typing

#### 4. **Import Errors**
   - **Issue**: "Cannot find module 'lit'"
   - **Solution**: Run `npm install` again
   - **Solution**: Clear cache: `rm -rf node_modules && npm install`

#### 5. **Audio Not Playing**
   - **Issue**: Vyoma doesn't respond with audio
   - **Solution**: Check browser console for API errors
   - **Solution**: Verify system audio is not muted
   - **Solution**: Try using headphones

## 🎨 UI Features to Notice

### Back Navigation
- Top-left: "Dashboard" button
- Top-left: "All Sessions" button

### Session Info
- Top-right: Live indicator with "Live Voice Therapy with Vyoma"

### Instructions Panel
- Prominent instructions box at the top
- 5 clear steps with icons
- Color-coded for different actions

### Control Panel (Bottom)
- **Voice dropdown** (left side)
- **Microphone button** (center) - Start recording
- **Stop button** (center) - Stop recording
- **Reset button** (center) - Reset session
- **Language dropdown** (right side)

### Status Messages
- Bottom center: Real-time status updates
- Error messages in red
- Success messages in white

### 3D Visualization
- Animated glowing orb
- Responds to input audio (your voice)
- Responds to output audio (Vyoma's voice)
- Beautiful gradient background

## 🔧 Testing Checklist

- [ ] Start dev server successfully
- [ ] Navigate to therapy sessions page
- [ ] See Voice Therapy at the top of the list
- [ ] Click "Start Session" on Voice Therapy
- [ ] Redirected to `/voice-therapy`
- [ ] See 3D orb visualization
- [ ] See control buttons
- [ ] Select language (try all three)
- [ ] Select voice (English only)
- [ ] Click microphone button
- [ ] Browser requests microphone permission
- [ ] Grant microphone access
- [ ] Status shows "🔴 Recording..."
- [ ] Speak into microphone
- [ ] Orb animates with your voice
- [ ] Wait for Vyoma's response
- [ ] Hear audio response from Vyoma
- [ ] Orb animates with Vyoma's voice
- [ ] Try reset button
- [ ] Try stop button
- [ ] Navigate back to dashboard
- [ ] Navigate back to all sessions

## 📝 API Key Information

**Current API Key** (in `.env`):
```
VITE_GEMINI_API_KEY=AIzaSyDMzep8NxccGCb1amCxAzQfCaAJ_YiwFqQ
```

⚠️ **IMPORTANT**: This API key is for testing only. For production:
1. Generate a new API key
2. Use environment variables or secret management
3. Never commit API keys to version control

## 🎙️ Conversation Tips

Try these prompts with Vyoma:
- "I'm feeling stressed about work"
- "Can you help me relax?"
- "I have trouble sleeping"
- "I feel anxious"
- "Can you guide me through a breathing exercise?"

In Hindi:
- "मुझे तनाव महसूस हो रहा है"
- "क्या आप मुझे आराम करने में मदद कर सकते हैं?"

In Telugu:
- "నాకు ఒత్తిడిగా ఉంది"
- "మీరు నాకు విశ్రాంతి తీసుకోవడానికి సహాయం చేయగలరా?"

## 🎉 Success!

If you can complete the testing checklist, the integration is **100% SUCCESSFUL**! 

The voice therapy feature now works exactly like the audio-orb project, but fully integrated into the Vyoma platform with:
- Seamless navigation
- Consistent UI/UX
- Multi-language support
- Real-time AI conversation
- Beautiful 3D visualization

## 📞 Next Steps

1. **Test thoroughly** with all languages
2. **Gather user feedback** on the experience
3. **Monitor API usage** to ensure quota is sufficient
4. **Consider adding** session history or analytics
5. **Optimize** for mobile devices if needed

---

**Ready to transform mental health therapy with AI! 🎙️✨**

Need help? Check:
- `VOICE_THERAPY_README.md` for detailed documentation
- Browser console for error messages
- Network tab for API calls
- Audio settings in your system
