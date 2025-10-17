const User = require('../models/User');

// Helper function: get all dates between two dates inclusive
function getDatesBetween(startDate, endDate) {
  const dates = [];
  let current = new Date(startDate);
  endDate = new Date(endDate);

  while (current <= endDate) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

// Helper to update currentStreak.weekActivity and days properly
function updateWeekActivity(streak, actionDate) {
  const todayStr = actionDate.toISOString().slice(0, 10);

  // If weekActivity empty, add 7 days ending with today (all false except today true)
  if (!streak.weekActivity || streak.weekActivity.length === 0) {
    streak.weekActivity = [];
    for (let i = 6; i >= 0; i--) {
      const dateObj = new Date(actionDate);
      dateObj.setDate(actionDate.getDate() - i);
      streak.weekActivity.push({
        date: new Date(dateObj.toISOString().slice(0, 10) + 'T00:00:00Z'), // UTC midnight ISO date string parsed back into Date
        dayOfMonth: dateObj.getUTCDate(),
        completed: i === 0,
      });
    }
    streak.days = 1; // today counted
    return;
  }

  // Fill missing days from last date recorded to yesterday with completed:false
  const lastEntryDate = new Date(streak.weekActivity[streak.weekActivity.length - 1].date);
  lastEntryDate.setUTCHours(0, 0, 0, 0);

  let currentDate = new Date(lastEntryDate);
  currentDate.setUTCDate(currentDate.getUTCDate() + 1);

  while (currentDate.toISOString().slice(0, 10) < todayStr) {
    streak.weekActivity.push({
      date: new Date(currentDate.toISOString().slice(0, 10) + 'T00:00:00Z'),
      dayOfMonth: currentDate.getUTCDate(),
      completed: false,
    });
    currentDate.setUTCDate(currentDate.getUTCDate() + 1);
  }

  // Add or mark today completed:true
  const todayEntry = streak.weekActivity.find(
    (e) => e.date.toISOString().slice(0, 10) === todayStr
  );

  if (todayEntry) {
    if (!todayEntry.completed) {
      todayEntry.completed = true;
      streak.days += 1;
    }
  } else {
    streak.weekActivity.push({
      date: new Date(todayStr + 'T00:00:00Z'),
      dayOfMonth: actionDate.getUTCDate(),
      completed: true,
    });
    streak.days += 1;
  }
}


// API 1 - Submit Assessment
exports.submitAssessment = async (req, res) => {
  const { name, score, recommendations } = req.body;
  const currentDate = new Date();

  try {
    let user = await User.findOne({ name });

    if (!user) {
      user = new User({
        name,
        assessment: {
          latestScore: score,
          previousScore: score,
          history: [{ score, date: currentDate }],
        },
        stats: {
          sessionsCompleted: { value: 12, change: 0, changeType: 'increase' },
          totalMinutes: { value: 180, changePercentage: 15, changeType: 'increase' },
          currentStreak: { days: 0, weekActivity: [] },
        },
        recommendations: recommendations || [],
        progressChart: { weekData: [] },
        recentActivity: [],
        thingsToDo: [],
      });
    } else {
      const prevScore = user.assessment.latestScore || 0;
      user.assessment.previousScore = prevScore;
      user.assessment.latestScore = score;

      const todayStr = currentDate.toISOString().slice(0, 10);
      const hasTodayEntry = user.assessment.history.some(
        (h) => h.date.toISOString().slice(0, 10) === todayStr
      );
      if (!hasTodayEntry) {
        user.assessment.history.push({ score, date: currentDate });
      }

      user.recommendations = recommendations || user.recommendations;

      // Fill missing days logic for streak
      const historyArray = user.assessment.history;
      if (historyArray.length > 1) {
        const lastEntry = historyArray[historyArray.length - 2].date;
        const dateList = getDatesBetween(new Date(lastEntry), currentDate);

        dateList.forEach((dateObj) => {
          const formatted = dateObj.toISOString().slice(0, 10);
          const exists = user.stats.currentStreak.weekActivity.some(
            (a) => a.date.toISOString().slice(0, 10) === formatted
          );
          if (!exists && formatted !== todayStr) {
            user.stats.currentStreak.weekActivity.push({
              date: dateObj,
              dayOfMonth: dateObj.getDate(),
              completed: false,
            });
          }
        });
      }
    }

    // Update progress chart - replace or add today score
    const weekday = currentDate.toLocaleString('en-US', { weekday: 'short' });
    const existingIndex = user.progressChart.weekData.findIndex((d) => d.day === weekday);
    if (existingIndex >= 0) {
      user.progressChart.weekData[existingIndex].score = score;
    } else {
      user.progressChart.weekData.push({ day: weekday, score });
    }

    // Safely increment sessionsCompleted change count
    if (typeof user.stats.sessionsCompleted.change !== 'number') {
      user.stats.sessionsCompleted.change = 1;
    } else {
      user.stats.sessionsCompleted.change += 1;
    }
    user.stats.sessionsCompleted.changeType = 'increase';

    // Update streak and weekActivity with helper
    updateWeekActivity(user.stats.currentStreak, currentDate);

    await user.save();

    res.status(200).json({
      message: 'Assessment submitted successfully',
      updatedUser: user,
    });
  } catch (err) {
    console.error('Error in submitAssessment:', err);
    res.status(500).json({ error: err.message });
  }
};

// API 2 - Get Dashboard
exports.getDashboard = async (req, res) => {
  const { name } = req.query;

  try {
    const user = await User.findOne({ name });
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Update streak on dashboard get (to keep updated)
    updateWeekActivity(user.stats.currentStreak, new Date());

    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// API 3 - Log Activity
exports.logActivity = async (req, res) => {
  const { name, id, title, category, duration, completedAt } = req.body;

  try {
    const user = await User.findOne({ name });
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Increase session count
    user.stats.sessionsCompleted.value += 1;

    const dateOfActivity = new Date(completedAt);
    const activityDateStr = dateOfActivity.toISOString().slice(0, 10);
    let streakEntry = user.stats.currentStreak.weekActivity.find(
      (entry) => entry.date.toISOString().slice(0, 10) === activityDateStr
    );
    if (!streakEntry) {
      // If no streak entry for the date, add one completed
      user.stats.currentStreak.weekActivity.push({
        date: dateOfActivity,
        dayOfMonth: dateOfActivity.getDate(),
        completed: true,
      });
      user.stats.currentStreak.days += 1;
    } else if (!streakEntry.completed) {
      streakEntry.completed = true;
      user.stats.currentStreak.days += 1;
    }

    // Add recentActivity at start
    user.recentActivity.unshift({ id, title, category, duration, completedAt });

    // Update streak for current date too
    updateWeekActivity(user.stats.currentStreak, dateOfActivity);

    await user.save();

    res.json({
      message: 'Activity logged successfully',
      user,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
