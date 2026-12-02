
const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "Personal",
    },

    frequency: {
      type: String,
      enum: ["Daily", "Weekly"],
      default: "Daily",
    },

    color: {
      type: String,
      default: "#8B5CF6",
    },

    completedDates: {
      type: [Date],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Habit", habitSchema);
