const express = require('express');
const router = express.Router();
const ttsController = require('../controllers/ttscontroller');

// Health check
router.get('/health', ttsController.healthCheck);

// Synthesize speech
router.post('/synthesize', ttsController.synthesizeSpeech);

// List available voices
router.get('/voices', ttsController.listVoices);

// Get recommended therapy voices
router.get('/therapy-voices', ttsController.getTherapyVoices);

module.exports = router;