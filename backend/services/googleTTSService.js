const textToSpeech = require('@google-cloud/text-to-speech');
const path = require('path');

class GoogleTTSService {
  constructor() {
    this.client = null;
    this.isInitialized = false;
    this.initializeClient();
  }

  initializeClient() {
    try {
      // Try to initialize with service account file
      const keyPath = path.join(__dirname, '../vyoma-tts-key.json');
      
      this.client = new textToSpeech.TextToSpeechClient({
        keyFilename: keyPath
      });
      
      this.isInitialized = true;
      console.log('✅ Google Cloud TTS Service initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize Google Cloud TTS:', error.message);
      console.log('⚠️  TTS service will not be available');
      this.isInitialized = false;
    }
  }

  async synthesizeSpeech(text, voiceConfig = {}) {
    if (!this.isInitialized) {
      throw new Error('Google TTS service is not initialized');
    }

    // Default voice configuration optimized for therapy (natural, warm voice)
    const request = {
      input: { text },
      voice: {
        languageCode: voiceConfig.languageCode || 'en-US',
        name: voiceConfig.voiceName || 'en-US-Neural2-F', // Warm, natural female voice
        ssmlGender: voiceConfig.gender || 'FEMALE'
      },
      audioConfig: {
        audioEncoding: 'MP3',
        // Enhanced settings for more natural, less robotic voice
        pitch: voiceConfig.pitch !== undefined ? voiceConfig.pitch : 0, // Natural pitch
        speakingRate: voiceConfig.speakingRate || 0.92, // Slightly slower for clarity and warmth
        volumeGainDb: voiceConfig.volumeGainDb || 0,
        // Add effects profile for better quality
        effectsProfileId: ['small-bluetooth-speaker-class-device'],
        // Sample rate for better quality
        sampleRateHertz: 24000
      }
    };

    try {
      const [response] = await this.client.synthesizeSpeech(request);
      return response.audioContent;
    } catch (error) {
      console.error('TTS Synthesis Error:', error);
      throw new Error(`Failed to synthesize speech: ${error.message}`);
    }
  }

  async listVoices(languageCode = 'en-US') {
    if (!this.isInitialized) {
      throw new Error('Google TTS service is not initialized');
    }

    try {
      const [result] = await this.client.listVoices({ languageCode });
      return result.voices;
    } catch (error) {
      console.error('Error listing voices:', error);
      throw new Error(`Failed to list voices: ${error.message}`);
    }
  }

  getStatus() {
    return {
      initialized: this.isInitialized,
      service: 'Google Cloud Text-to-Speech',
      version: '5.x'
    };
  }
}

// Create singleton instance
const ttsService = new GoogleTTSService();

module.exports = ttsService;