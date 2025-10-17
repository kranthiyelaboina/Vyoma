// assessmentRoutes.js
const express = require('express');
const router = express.Router();
const assessmentController = require('../controllers/assessmentController');

router.post('/submit', assessmentController.submitAssessment);
router.get('/dashboard', assessmentController.getDashboard);
router.post('/activity', assessmentController.logActivity);

module.exports = router;  // Make sure router is exported here
