const ttsService = require('../services/googleTTSservice');

// Health check endpoint
exports.healthCheck = (req, res) => {
  try {
    const status = ttsService.getStatus();
    res.json({
      status: status.initialized ? 'ok' : 'error',
      message: status.initialized 
        ? 'TTS Service is running' 
        : 'TTS Service is not available',
      service: status.service,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// Text-to-Speech synthesis endpoint
exports.synthesizeSpeech = async (req, res) => {
  try {
    const { text, voiceConfig } = req.body;

    // Validation
    if (!text) {
      return res.status(400).json({
        error: 'Text is required',
        message: 'Please provide text to synthesize'
      });
    }

    if (typeof text !== 'string') {
      return res.status(400).json({
        error: 'Invalid text format',
        message: 'Text must be a string'
      });
    }

    // Limit text length (Google TTS has a 5000 character limit)
    if (text.length > 5000) {
      return res.status(400).json({
        error: 'Text too long',
        message: 'Text must be less than 5000 characters'
      });
    }

    console.log(`[TTS] 🎙️  Generating speech for: "${text.substring(0, 50)}..."`);
    console.log(`[TTS] Voice config:`, voiceConfig || 'using defaults');

    // Call TTS service
    const audioContent = await ttsService.synthesizeSpeech(text, voiceConfig);

    // Set response headers for audio streaming
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Length': audioContent.length,
      'Cache-Control': 'no-cache',
      'Accept-Ranges': 'bytes'
    });

    res.send(audioContent);

    console.log(`[TTS] ✅ Generated ${audioContent.length} bytes of audio`);
  } catch (error) {
    console.error('[TTS Error]:', error);
    
    res.status(500).json({
      error: 'TTS generation failed',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// List available voices endpoint
exports.listVoices = async (req, res) => {
  try {
    const languageCode = req.query.lang || 'en-US';
    
    console.log(`[TTS] Fetching voices for language: ${languageCode}`);
    
    const voices = await ttsService.listVoices(languageCode);
    
    // Format voice data for easier consumption
    const formattedVoices = voices.map(voice => ({
      name: voice.name,
      gender: voice.ssmlGender,
      languageCodes: voice.languageCodes,
      naturalSampleRateHertz: voice.naturalSampleRateHertz
    }));

    res.json({
      count: formattedVoices.length,
      languageCode,
      voices: formattedVoices
    });

    console.log(`[TTS] ✅ Found ${formattedVoices.length} voices`);
  } catch (error) {
    console.error('[TTS Error]:', error);
    
    res.status(500).json({
      error: 'Failed to fetch voices',
      message: error.message
    });
  }
};

// Get recommended therapy voices
exports.getTherapyVoices = (req, res) => {
  const recommendedVoices = [
    {
      name: 'en-US-Neural2-F',
      description: 'Warm, empathetic female voice (Recommended)',
      gender: 'FEMALE',
      languageCode: 'en-US',
      recommended: true
    },
    {
      name: 'en-US-Neural2-H',
      description: 'Calm, soothing female voice',
      gender: 'FEMALE',
      languageCode: 'en-US',
      recommended: true
    },
    {
      name: 'en-US-Neural2-C',
      description: 'Professional female voice',
      gender: 'FEMALE',
      languageCode: 'en-US',
      recommended: false
    },
    {
      name: 'en-US-Neural2-A',
      description: 'Clear, friendly male voice',
      gender: 'MALE',
      languageCode: 'en-US',
      recommended: false
    }
  ];

  res.json({
    message: 'Recommended voices for therapy applications',
    voices: recommendedVoices
  });
};