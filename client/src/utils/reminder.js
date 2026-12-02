
const API = `${import.meta.env.VITE_API_URL}/auth`;

// Check browser notification support
export const isNotificationSupported = () => {
  return "Notification" in window;
};

// Request notification permission
export const requestReminderPermission = async () => {
  if (!isNotificationSupported()) {
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission === "denied") {
    return false;
  }

  const permission = await Notification.requestPermission();

  return permission === "granted";
};

// Start daily reminder scheduler
export const startReminderScheduler = () => {
  let isRunning = true;

  const checkReminder = async () => {
    if (!isRunning) return;

    try {
      const token = localStorage.getItem("habitflow_token");

      if (!token || !isNotificationSupported()) return;

      if (Notification.permission !== "granted") return;

      const response = await fetch(`${API}/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) return;

      const user = data.user;

      if (!user.reminderEnabled || !user.reminderTime) return;

      const now = new Date();

      const currentTime = [
        String(now.getHours()).padStart(2, "0"),
        String(now.getMinutes()).padStart(2, "0"),
      ].join(":");

      const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-");

      const lastReminderDate = localStorage.getItem(
        "habitflow_last_reminder"
      );

     if (
  currentTime >= user.reminderTime &&
  lastReminderDate !== today
) {
        new Notification("HabitFlow Reminder 🔔", {
          body: "Time to complete your daily habits. Keep your streak alive!",
          icon: "/vite.svg",
        });

        localStorage.setItem("habitflow_last_reminder", today);
      }
    } catch (error) {
      console.error("Reminder error:", error);
    }
  };

  // Check immediately and then every 30 seconds
  checkReminder();

  const intervalId = setInterval(checkReminder, 30000);

  // Cleanup scheduler
  return () => {
    isRunning = false;
    clearInterval(intervalId);
  };
};
