import { requestReminderPermission } from "./utils/reminder";
import { useEffect, useState } from "react";
import {
  User,
  Lock,
  ArrowLeft,
  Save,
  Bell,
  Clock,
} from "lucide-react";

const API = `${import.meta.env.VITE_API_URL}/auth`;

export default function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Reminder States
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState("09:00");
  const [reminderLoading, setReminderLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("habitflow_token")}`,
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API}/me`, {
          headers: getHeaders(),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setName(data.user.name);
        setEmail(data.user.email);

        setReminderEnabled(data.user.reminderEnabled ?? false);
        setReminderTime(data.user.reminderTime || "09:00");
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProfile();
  }, []);

  // Update Profile
  const updateProfile = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/profile`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      localStorage.setItem(
        "habitflow_user",
        JSON.stringify(data.user)
      );

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update Reminder
 
const updateReminder = async (e) => {
  e.preventDefault();
  setError("");
  setMessage("");
  setReminderLoading(true);

  try {
    if (reminderEnabled) {
      const permissionGranted = await requestReminderPermission();

      if (!permissionGranted) {
        throw new Error(
          "Please allow browser notifications to receive reminders."
        );
      }
    }

    const response = await fetch(`${API}/reminder`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify({
        reminderEnabled,
        reminderTime,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Reminder update failed");
    }

    setMessage("Reminder settings saved successfully!");
  } catch (err) {
    setError(err.message);
  } finally {
    setReminderLoading(false);
  }
};


  // Change Password
  const updatePassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await fetch(`${API}/change-password`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password update failed");
      }

      setCurrentPassword("");
      setNewPassword("");
      setMessage("Password changed successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">

        <button
        
  onClick={() => window.location.href = "/dashboard"}
          className="flex items-center gap-2 text-slate-600 hover:text-violet-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-xlfont-bold text-slate-900">
            Profile Settings
          </h1>
          <p className="text-slate-500 mt-2">
            Manage your account information and password.
          </p>
        </div>

        {message && (
          <div className="bg-green-50 text-green-700 p-3 rounded-xl mb-5">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-5">
            {error}
          </div>
        )}

        {/* Personal Information */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
              <User size={22} />
            </div>
            <div>
              <h2 className="font-bold text-lg">Personal Information</h2>
              <p className="text-sm text-slate-500">
                Update your name and email.
              </p>
            </div>
          </div>

          <form onSubmit={updateProfile} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-60"
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </form>
        </div>

        {/* Daily Reminder */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
              <Bell size={22} />
            </div>
            <div>
              <h2 className="font-bold text-lg">Daily Reminder</h2>
              <p className="text-sm text-slate-500">
                Set a daily reminder for your habits.
              </p>
            </div>
          </div>

          <form onSubmit={updateReminder} className="space-y-5">
            <div className="flex items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="font-semibold text-slate-800">
                  Enable Daily Reminder
                </p>
                <p className="text-sm text-slate-500">
                  Turn your daily reminder on or off.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setReminderEnabled(!reminderEnabled)}
                aria-label="Toggle daily reminder"
                aria-pressed={reminderEnabled}
                className={`w-14 h-7 rounded-full p-1 transition ${
                  reminderEnabled ? "bg-violet-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`block w-5 h-5 bg-white rounded-full transition-transform ${
                    reminderEnabled ? "translate-x-7" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Reminder Time
              </label>

              <div className="relative">
                <Clock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="time"
                  value={reminderTime}
                  onChange={(e) => setReminderTime(e.target.value)}
                  disabled={!reminderEnabled}
                  className="w-full border border-slate-200 rounded-xl p-3 pl-10 outline-none focus:border-violet-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={reminderLoading}
              className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-60"
            >
              <Save size={18} />
              {reminderLoading ? "Saving..." : "Save Reminder"}
            </button>
          </form>
        </div>

        {/* Change Password */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
              <Lock size={22} />
            </div>
            <div>
              <h2 className="font-bold text-lg">Change Password</h2>
              <p className="text-sm text-slate-500">
                Keep your account secure.
              </p>
            </div>
          </div>

          <form onSubmit={updatePassword} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={passwordLoading}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-60"
            >
              <Lock size={18} />
              {passwordLoading ? "Updating..." : "Change Password"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
