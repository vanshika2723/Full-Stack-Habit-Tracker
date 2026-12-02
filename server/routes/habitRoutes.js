
const express = require("express");
const router = express.Router();

const Habit = require("../models/Habit");
const { protect } = require("../middleware/authMiddleware");

// All routes require login
router.use(protect);

// GET ALL USER HABITS
router.get("/", async (req, res) => {
  try {
    const habits = await Habit.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      habits,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET USER ACHIEVEMENTS
router.get("/achievements", async (req, res) => {
  try {
    const habits = await Habit.find({
      user: req.user._id,
    });

    // Total completed check-ins
    const totalCheckins = habits.reduce(
      (total, habit) => total + habit.completedDates.length,
      0
    );

    // Get unique completed dates
    const completedDays = new Set();

    habits.forEach((habit) => {
      habit.completedDates.forEach((date) => {
        completedDays.add(date.toISOString().slice(0, 10));
      });
    });

    // Today's local date
    const now = new Date();
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    // Sort completed dates and ignore future dates
    const sortedDays = [...completedDays]
      .filter((day) => day <= today)
      .sort()
      .reverse();

    // Calculate current streak
    let currentStreak = 0;

    if (sortedDays.length > 0) {
      const startDate = new Date(`${today}T00:00:00.000Z`);

      // If today is not completed, allow yesterday's streak
      if (sortedDays[0] !== today) {
        startDate.setUTCDate(startDate.getUTCDate() - 1);
      }

      const expectedDate = new Date(startDate);

      for (const day of sortedDays) {
        const expectedKey = expectedDate
          .toISOString()
          .slice(0, 10);

        if (day === expectedKey) {
          currentStreak++;
          expectedDate.setUTCDate(expectedDate.getUTCDate() - 1);
        } else {
          break;
        }
      }
    }

    // Achievement badges
    const badges = [
      {
        id: "first-habit",
        title: "First Habit",
        description: "Complete your first habit",
        icon: "🌱",
        requirement: 1,
        progress: Math.min(totalCheckins, 1),
        earned: totalCheckins >= 1,
      },
      {
        id: "streak-3",
        title: "3-Day Streak",
        description: "Complete habits for 3 consecutive days",
        icon: "🔥",
        requirement: 3,
        progress: Math.min(currentStreak, 3),
        earned: currentStreak >= 3,
      },
      {
        id: "streak-7",
        title: "7-Day Streak",
        description: "Complete habits for 7 consecutive days",
        icon: "⭐",
        requirement: 7,
        progress: Math.min(currentStreak, 7),
        earned: currentStreak >= 7,
      },
      {
        id: "streak-30",
        title: "30-Day Streak",
        description: "Complete habits for 30 consecutive days",
        icon: "🏆",
        requirement: 30,
        progress: Math.min(currentStreak, 30),
        earned: currentStreak >= 30,
      },
      {
        id: "century",
        title: "Century",
        description: "Complete 100 habit check-ins",
        icon: "💯",
        requirement: 100,
        progress: Math.min(totalCheckins, 100),
        earned: totalCheckins >= 100,
      },
    ];

    res.status(200).json({
      success: true,
      totalCheckins,
      currentStreak,
      unlockedCount: badges.filter((badge) => badge.earned).length,
      totalBadges: badges.length,
      badges,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ADD NEW HABIT
router.post("/", async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      frequency,
      color,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Habit name is required",
      });
    }

    const habit = await Habit.create({
      user: req.user._id,
      name,
      description,
      category,
      frequency,
      color,
    });

    res.status(201).json({
      success: true,
      message: "Habit added successfully",
      habit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// UPDATE HABIT - SECURE
router.put("/:id", async (req, res) => {
  try {
    const { name, description, category, frequency, color } = req.body;

    const updateData = {};

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Habit name is required",
        });
      }
      updateData.name = name.trim();
    }

    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;
    if (frequency !== undefined) updateData.frequency = frequency;
    if (color !== undefined) updateData.color = color;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const habit = await Habit.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Habit updated successfully",
      habit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE HABIT
router.delete("/:id", async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Habit deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// DAILY CHECK-IN
router.post("/:id/checkin", async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found",
      });
    }

    const date = req.body.date
      ? new Date(req.body.date)
      : new Date();

    if (Number.isNaN(date.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid date",
      });
    }

    const dateKey = date.toISOString().slice(0, 10);

    const existingIndex = habit.completedDates.findIndex(
      (completedDate) =>
        completedDate.toISOString().slice(0, 10) === dateKey
    );

    if (existingIndex >= 0) {
      habit.completedDates.splice(existingIndex, 1);
    } else {
      habit.completedDates.push(
        new Date(`${dateKey}T00:00:00.000Z`)
      );
    }

    await habit.save();

    res.status(200).json({
      success: true,
      message: "Habit check-in updated",
      habit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
