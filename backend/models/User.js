const mongoose = require('mongoose');

const HistorySchema = new mongoose.Schema({
  score: Number,
  date: Date,
});

const RecommendationSchema = new mongoose.Schema({
  id: String,
  title: String,
  thumbnail: String,
  category: String,
  duration: String,
});

const WeekActivitySchema = new mongoose.Schema({
  date: Date,
  dayOfMonth: Number,
  completed: Boolean,
});

const ProgressSchema = new mongoose.Schema({
  day: String,
  score: Number,
});

const ActivitySchema = new mongoose.Schema({
  id: String,
  title: String,
  category: String,
  duration: String,
  completedAt: Date,
});

const UserSchema = new mongoose.Schema({
  name: String,
  assessment: {
    latestScore: Number,
    previousScore: Number,
    history: [HistorySchema],
  },
  stats: {
    sessionsCompleted: {
      value: Number,
      change: Number,
      changeType: String,
    },
    totalMinutes: {
      value: Number,
      changePercentage: Number,
      changeType: String,
    },
    currentStreak: {
      days: Number,
      weekActivity: [WeekActivitySchema],
    },
  },
  recommendations: [RecommendationSchema],
  progressChart: {
    weekData: [ProgressSchema],
  },
  recentActivity: [ActivitySchema],
  thingsToDo: [
    {
      time: String,
      title: String,
      description: String,
    },
  ],
  // Optionally include userId if needed
  // userId: { type: String, unique: true, sparse: true }
});

module.exports = mongoose.model('User', UserSchema);
