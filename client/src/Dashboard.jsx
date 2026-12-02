
// import { useEffect, useState } from "react";
// import {
//   LayoutDashboard,
//   Target,
//   Flame,
//   CheckCircle2,
//   Plus,
//   BookOpen,
//   Dumbbell,
//   Pencil,
//   Heart,
//   Briefcase,
//   Trash2,
//   Circle,
//   CalendarDays,
//   TrendingUp,
// } from "lucide-react";

// const API = "http://localhost:5000/api/habits";

// const getAuthHeaders = () => ({
//   Authorization: `Bearer ${localStorage.getItem("habitflow_token")}`,
// });

// const categories = [
//   { name: "Study", icon: BookOpen },
//   { name: "Health", icon: Heart },
//   { name: "Fitness", icon: Dumbbell },
//   { name: "Personal", icon: Briefcase },
// ];

// // Date helper
// const getDateKey = (date) => {
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const day = String(date.getDate()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// };

// // Get completed dates of all habits
// const getCompletedDayKeys = (habits) => {
//   const dates = new Set();

//   habits.forEach((habit) => {
//     habit.completedDates?.forEach((date) => {
//       dates.add(getDateKey(new Date(date)));
//     });
//   });

//   return dates;
// };

// // Calculate current and best streak
// const calculateStreaks = (habits) => {
//   const completedDays = getCompletedDayKeys(habits);

//   if (completedDays.size === 0) {
//     return { current: 0, best: 0 };
//   }

//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   const yesterday = new Date(today);
//   yesterday.setDate(yesterday.getDate() - 1);

//   let current = 0;
//   const startDate = completedDays.has(getDateKey(today))
//     ? today
//     : yesterday;

//   let checkDate = new Date(startDate);

//   while (completedDays.has(getDateKey(checkDate))) {
//     current++;
//     checkDate.setDate(checkDate.getDate() - 1);
//   }

//   const sortedDates = [...completedDays].sort();

//   let best = 0;
//   let streak = 0;
//   let previousDate = null;

//   sortedDates.forEach((dateKey) => {
//     const date = new Date(`${dateKey}T00:00:00`);

//     if (previousDate) {
//       const difference =
//         (date - previousDate) / (1000 * 60 * 60 * 24);

//       streak = difference === 1 ? streak + 1 : 1;
//     } else {
//       streak = 1;
//     }

//     best = Math.max(best, streak);
//     previousDate = date;
//   });

//   return { current, best };
// };

// export default function Dashboard() {
//   const [habits, setHabits] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);

//   // Edit Habit States
// const [showEditForm, setShowEditForm] = useState(false);
// const [editingHabitId, setEditingHabitId] = useState(null);
// const [editName, setEditName] = useState("");
// const [editDescription, setEditDescription] = useState("");
// const [editCategory, setEditCategory] = useState("Personal");
//   const [name, setName] = useState("");
//   const [category, setCategory] = useState("Personal");
//   const [description, setDescription] = useState("");
//   const [achievements, setAchievements] = useState(null);
//   const [achievementLoading, setAchievementLoading] = useState(true);

//   const today = getDateKey(new Date());
// const [currentMonth, setCurrentMonth] = useState(new Date());
// const [selectedDate, setSelectedDate] = useState(
//   getDateKey(new Date())
// );
//   const completed = habits.filter((habit) =>
//     habit.completedDates?.some(
//       (date) => getDateKey(new Date(date)) === today
//     )
//   ).length;

//   const percentage = habits.length
//     ? Math.round((completed / habits.length) * 100)
//     : 0;

// // Weekly progress data
// const completedDayKeys = getCompletedDayKeys(habits);

// const weeklyData = Array.from({ length: 7 }, (_, index) => {
//   const date = new Date();
//   date.setHours(0, 0, 0, 0);
//   date.setDate(date.getDate() - (6 - index));

//   const key = getDateKey(date);
//   const dayCompleted = habits.filter((habit) =>
//     habit.completedDates?.some(
//       (completedDate) =>
//         getDateKey(new Date(completedDate)) === key
//     )
//   ).length;

//   return {
//     day: date.toLocaleDateString("en-US", {
//       weekday: "short",
//     }),
//     completed: dayCompleted,
//     percentage: habits.length
//       ? Math.round((dayCompleted / habits.length) * 100)
//       : 0,
//     date: key,
//   };
// });

// const streaks = calculateStreaks(habits);

// // Monthly calendar calculations
// const year = currentMonth.getFullYear();
// const month = currentMonth.getMonth();

// const daysInMonth = new Date(year, month + 1, 0).getDate();

// const firstDay = new Date(year, month, 1).getDay();

// const calendarDays = Array.from(
//   { length: firstDay + daysInMonth },
//   (_, index) => {
//     if (index < firstDay) return null;
//     return index - firstDay + 1;
//   }
// );

// // Selected date habit summary
// const selectedHabits = habits.filter((habit) =>
//   habit.completedDates?.some(
//     (date) =>
//       getDateKey(new Date(date)) === selectedDate
//   )
// );

// const selectedDateObject = new Date(`${selectedDate}T00:00:00`);

// const selectedDateLabel = selectedDateObject.toLocaleDateString(
//   "en-US",
//   {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//   }
// );

//   const fetchHabits = async () => {
//     try {
//       const response = await fetch(API, {
//         headers: getAuthHeaders(),
//       });
//       const data = await response.json();

//       if (data.success) {
//         setHabits(data.habits);
//       }
//     } catch (error) {
//       console.error("Failed to load habits:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchAchievements = async () => {
//     try {
//       const response = await fetch(`${API}/achievements`, {
//         headers: getAuthHeaders(),
//       });
//       const data = await response.json();

//       if (response.ok && data.success) {
//         setAchievements(data);
//       }
//     } catch (error) {
//       console.error("Failed to load achievements:", error);
//     } finally {
//       setAchievementLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchHabits();
//     fetchAchievements();
//   }, []);

//   const addHabit = async (e) => {
//     e.preventDefault();

//     if (!name.trim()) return;

//     try {
//       const response = await fetch(API, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           ...getAuthHeaders(),
//         },
//         body: JSON.stringify({
//           name,
//           description,
//           category,
//           frequency: "Daily",
//           color: "#8B5CF6",
//         }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         setName("");
//         setDescription("");
//         setCategory("Personal");
//         setShowForm(false);
//         fetchHabits();
//       } else {
//         alert(data.message);
//       }
//     } catch (error) {
//       alert("Unable to add habit");
//     }
//   };

//  // Open Edit Habit Form
// const openEditForm = (habit) => {
//   setEditingHabitId(habit._id);
//   setEditName(habit.name);
//   setEditDescription(habit.description || "");
//   setEditCategory(habit.category || "Personal");
//   setShowEditForm(true);
// };

// // Save Edited Habit
// const updateHabit = async (e) => {
//   e.preventDefault();

//   if (!editName.trim()) {
//     alert("Habit name is required");
//     return;
//   }

//   try {
//     const response = await fetch(`${API}/${editingHabitId}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         ...getAuthHeaders(),
//       },
//       body: JSON.stringify({
//         name: editName.trim(),
//         description: editDescription,
//         category: editCategory,
//       }),
//     });

//     const data = await response.json();

//     if (!response.ok || !data.success) {
//       throw new Error(data.message || "Unable to update habit");
//     }

//     setHabits((previousHabits) =>
//       previousHabits.map((habit) =>
//         habit._id === editingHabitId ? data.habit : habit
//       )
//     );

//     setShowEditForm(false);
//     setEditingHabitId(null);
//     alert("Habit updated successfully!");
//   } catch (error) {
//     alert(error.message);
//   }
// };
// const toggleHabit = async (id) => {
//   try {
//     const response = await fetch(`${API}/${id}/checkin`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         ...getAuthHeaders(),
//       },
//       body: JSON.stringify({ date: today }),
//     });

//     const data = await response.json();

//     if (!response.ok || !data.success) {
//       alert(data.message || "Unable to update habit");
//       return;
//     }

//     // Update habit directly without another GET request
//     setHabits((previousHabits) =>
//       previousHabits.map((habit) =>
//         habit._id === id ? data.habit : habit
//       )
//     );

//     fetchAchievements();
//   } catch (error) {
//     console.error("Check-in error:", error);
//     alert("Unable to update habit");
//   }
// };


//   const deleteHabit = async (id) => {
//     if (!window.confirm("Delete this habit?")) return;

//     try {
//       const response = await fetch(`${API}/${id}`, {
//         method: "DELETE",
//         headers: getAuthHeaders(),
//       });

//       const data = await response.json();

//       if (data.success) {
//         fetchHabits();
//         fetchAchievements();
//       } else {
//         alert(data.message);
//       }
//     } catch (error) {
//       alert("Unable to delete habit");
//     }
//   };
// const user = JSON.parse(
//   localStorage.getItem("habitflow_user") || "{}"
// );

// const handleLogout = () => {
//   localStorage.removeItem("habitflow_token");
//   localStorage.removeItem("habitflow_user");

//   window.location.href = "/";
// };
//   return (
//     <div className="min-h-screen bg-slate-50">
     
// <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
//   <div className="w-full max-w-none mx-auto flex flex-wrap items-center justify-between gap-4">

//     {/* Logo */}
//     <div className="flex items-center gap-3">
//       <div className="bg-violet-600 text-white p-2.5 rounded-xl">
//         <Target size={25} />
//       </div>

//       <div>
//         <h1 className="text-xl font-bold text-slate-900">
//           HabitFlow
//         </h1>
//         <p className="text-xs text-slate-500">
//           Build better habits, every day
//         </p>
//       </div>
//     </div>

//     {/* Right Side Actions */}
//     <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">

//       {/* User Details */}
//       <div className="hidden md:block text-right mr-2">
//         <p className="text-sm font-semibold text-slate-800">
//           {user.name || "User"}
//         </p>
//         <p className="text-xs text-slate-500">
//           {user.email || ""}
//         </p>
//       </div>

//       {/* Profile */}
//       <button
//         onClick={() => window.location.href = "/profile"}
//         className="px-3 sm:px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-medium transition"
//       >
//         Profile Settings
//       </button>

//       {/* Logout */}
//       <button
//         onClick={handleLogout}
//         className="px-3 sm:px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium hover:bg-red-50 hover:text-red-600 transition"
//       >
//         Logout
//       </button>

     

//     </div>
//   </div>
// </header>


//       <main className="w-full max-w-none mx-auto px-4 sm:px-6 py-6 sm:py-8">
      
// <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//   <div>
//     <p className="text-sm text-violet-600 font-semibold">
//       YOUR PERSONAL DASHBOARD
//     </p>

//     <h2 className="text-xlfont-bold text-slate-900 mt-2">
//       Good morning! 👋
//     </h2>

//     <p className="text-slate-500 mt-2">
//       Small steps every day lead to big changes.
//     </p>
//   </div>

//   <button
//     onClick={() => setShowForm(true)}
//     className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl font-semibold shadow-sm transition"
//   >
//     <Plus size={19} />
//     Add Habit
//   </button>
// </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//           <StatCard
//             icon={Target}
//             title="Total Habits"
//             value={habits.length}
//             color="violet"
//           />
//           <StatCard
//             icon={CheckCircle2}
//             title="Completed Today"
//             value={`${completed}/${habits.length}`}
//             color="emerald"
//           />
//           <StatCard
//             icon={TrendingUp}
//             title="Daily Progress"
//             value={`${percentage}%`}
//             color="blue"
//           />
//          <StatCard
//   icon={Flame}
//   title="Current Streak"
//   value={`${streaks.current} Days`}
//   color="orange"
// />
//         </div>

// {/* MONTHLY CALENDAR */}
// <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-4 mb-6 shadow-sm">

//   <div className="flex justify-between items-center mb-6">
//     <div>
//       <h3 className="text-lg font-bold text-slate-900">
//         Monthly Calendar
//       </h3>
//       <p className="text-sm text-slate-500 mt-1">
//         Track your daily consistency
//       </p>
//     </div>

//     <CalendarDays className="text-violet-600" size={25} />
//   </div>

//   {/* Month Navigation */}
//   <div className="flex justify-between items-center mb-6">
//     <button
//       onClick={() =>
//         setCurrentMonth(
//           new Date(year, month - 1, 1)
//         )
//       }
//       className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-violet-100"
//     >
//       ←
//     </button>

//     <h3 className="font-bold text-lg">
//       {currentMonth.toLocaleDateString("en-US", {
//         month: "long",
//         year: "numeric",
//       })}
//     </h3>

//     <button
//       onClick={() =>
//         setCurrentMonth(
//           new Date(year, month + 1, 1)
//         )
//       }
//       className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-violet-100"
//     >
//       →
//     </button>
//   </div>

//   {/* Week Days */}
//   <div className="grid grid-cols-7 gap-2 mb-3">
//     {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
//       (day) => (
//         <div
//           key={day}
//           className="text-center text-xs font-semibold text-slate-400"
//         >
//           {day}
//         </div>
//       )
//     )}
//   </div>

//   {/* Calendar Dates */}
//   <div className="grid grid-cols-7 gap-2">
//     {calendarDays.map((day, index) => {
//       if (!day) {
//         return <div key={`empty-${index}`} />;
//       }

//       const date = new Date(year, month, day);
//       const dateKey = getDateKey(date);

//       const isToday = dateKey === getDateKey(new Date());
//       const isSelected = dateKey === selectedDate;

//       const isCompleted = habits.some((habit) =>
//         habit.completedDates?.some(
//           (completedDate) =>
//             getDateKey(new Date(completedDate)) === dateKey
//         )
//       );

//       return (
//         <button
//           key={dateKey}
//           onClick={() => setSelectedDate(dateKey)}
//           className={`relative h-11 rounded-xl text-sm font-medium transition
//             ${
//               isSelected
//                 ? "bg-violet-600 text-white"
//                 : isToday
//                 ? "border-2 border-violet-500 text-violet-700"
//                 : "hover:bg-violet-50 text-slate-700"
//             }`}
//         >
//           {day}

//           {isCompleted && (
//             <span
//               className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
//                 isSelected ? "bg-white" : "bg-emerald-500"
//               }`}
//             />
//           )}
//         </button>
//       );
//     })}
//   </div>

//   {/* Selected Date Details */}
//   <div className="mt-6 pt-5 border-t border-slate-100">
//     <h4 className="font-bold text-slate-800">
//       {selectedDateLabel}
//     </h4>

//     <p className="text-sm text-slate-500 mt-1">
//       {selectedHabits.length} of {habits.length} habits completed
//     </p>

//     <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
//       <div
//         className="bg-emerald-500 h-full rounded-full transition-all"
//         style={{
//           width: `${
//             habits.length
//               ? (selectedHabits.length / habits.length) * 100
//               : 0
//           }%`,
//         }}
//       />
//     </div>

//     {selectedHabits.length > 0 ? (
//       <div className="mt-4 space-y-2">
//         {selectedHabits.map((habit) => (
//           <div
//             key={habit._id}
//             className="flex items-center gap-2 text-sm text-emerald-700"
//           >
//             <CheckCircle2 size={17} />
//             {habit.name}
//           </div>
//         ))}
//       </div>
//     ) : (
//       <p className="text-sm text-slate-400 mt-4">
//         No completed habits on this date.
//       </p>
//     )}
//   </div>

// </section>


// {/* WEEKLY PROGRESS */}
// <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-4 mb-6 shadow-sm">
//   <div className="flex justify-between items-center mb-6">
//     <div>
//       <h3 className="text-lg font-bold text-slate-900">
//         Weekly Progress
//       </h3>
//       <p className="text-sm text-slate-500 mt-1">
//         Your habit completion over the last 7 days
//       </p>
//     </div>

//     <div className="bg-violet-50 text-violet-600 p-3 rounded-xl">
//       <TrendingUp size={22} />
//     </div>
//   </div>

//   <div className="grid grid-cols-7 gap-1.5 sm:gap-3 items-end">
//     {weeklyData.map((item) => (
//       <div key={item.date} className="text-center">
//         <p className="text-xs font-semibold text-slate-500 mb-2">
//           {item.percentage}%
//         </p>

//         <div className="h-24 sm:h-32 bg-slate-100 rounded-xl flex items-end overflow-hidden">
//           <div
//             className="w-full bg-violet-500 rounded-xl transition-all duration-500"
//             style={{
//               height: `${item.percentage}%`,
//               minHeight: item.percentage > 0 ? "6px" : "0px",
//             }}
//           />
//         </div>

//         <p className="text-xs text-slate-500 mt-3">
//           {item.day}
//         </p>
//       </div>
//     ))}
//   </div>
// </section>

// {/* STREAK OVERVIEW */}
// <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//   <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
//     <div className="flex items-center gap-3">
//       <div className="bg-white p-3 rounded-xl text-orange-500">
//         <Flame size={25} />
//       </div>
//       <div>
//         <p className="text-sm text-orange-700">Current Streak</p>
//         <h3 className="text-xl font-bold text-orange-900">
//           {streaks.current} Days
//         </h3>
//       </div>
//     </div>
//     <p className="text-sm text-orange-700 mt-4">
//       Keep your consistency going!
//     </p>
//   </div>

//   <div className="bg-violet-50 border border-violet-100 rounded-2xl p-4">
//     <div className="flex items-center gap-3">
//       <div className="bg-white p-3 rounded-xl text-violet-600">
//         <TrendingUp size={25} />
//       </div>
//       <div>
//         <p className="text-sm text-violet-700">Best Streak</p>
//         <h3 className="text-xl font-bold text-violet-900">
//           {streaks.best} Days
//         </h3>
//       </div>
//     </div>
//     <p className="text-sm text-violet-700 mt-4">
//       Your longest consistency record
//     </p>
//   </div>
// </div>

// {/* ACHIEVEMENT BADGES */}
// <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-4 mb-6 shadow-sm">
//   <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
//     <div>
//       <h3 className="text-lg font-bold text-slate-900">Achievement Badges</h3>
//       <p className="text-sm text-slate-500 mt-1">
//         Celebrate every milestone in your habit journey
//       </p>
//     </div>

//     <div className="bg-violet-50 text-violet-700 px-4 py-2 rounded-xl text-sm font-semibold">
//       {achievementLoading
//         ? "Loading badges..."
//         : `${achievements?.unlockedCount || 0} / ${achievements?.totalBadges || 5} Unlocked`}
//     </div>
//   </div>

//   {achievementLoading ? (
//     <p className="text-center py-8 text-slate-500">Loading achievements...</p>
//   ) : !achievements ? (
//     <p className="text-center py-8 text-slate-500">
//       Unable to load achievements. Please refresh the page.
//     </p>
//   ) : (
//     <>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
//         {achievements.badges.map((badge) => (
//           <div
//             key={badge.id}
//             className={`rounded-2xl border p-4 transition ${
//               badge.earned
//                 ? "border-violet-200 bg-violet-50"
//                 : "border-slate-200 bg-slate-50"
//             }`}
//           >
//             <div className="flex items-center justify-between">
//               <span className={`text-xl${badge.earned ? "" : "grayscale opacity-50"}`}>
//                 {badge.icon}
//               </span>
//               <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
//                 badge.earned
//                   ? "bg-emerald-100 text-emerald-700"
//                   : "bg-slate-200 text-slate-500"
//               }`}>
//                 {badge.earned ? "Unlocked" : "Locked"}
//               </span>
//             </div>

//             <h4 className="font-bold text-slate-900 mt-4">{badge.title}</h4>
//             <p className="text-xs text-slate-500 mt-1 min-h-8">
//               {badge.description}
//             </p>

//             <div className="mt-4">
//               <div className="flex justify-between text-xs text-slate-500 mb-2">
//                 <span>Progress</span>
//                 <span>{badge.progress} / {badge.requirement}</span>
//               </div>
//               <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
//                 <div
//                   className={`h-full rounded-full transition-all ${
//                     badge.earned ? "bg-emerald-500" : "bg-violet-500"
//                   }`}
//                   style={{
//                     width: `${Math.min(
//                       (badge.progress / badge.requirement) * 100,
//                       100
//                     )}%`,
//                   }}
//                 />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
//         <div className="rounded-xl bg-slate-50 p-4">
//           <p className="text-sm text-slate-500">Total Check-ins</p>
//           <p className="text-xl font-bold text-slate-900 mt-1">
//             {achievements.totalCheckins}
//           </p>
//         </div>
//         <div className="rounded-xl bg-slate-50 p-4">
//           <p className="text-sm text-slate-500">Current Achievement Streak</p>
//           <p className="text-xl font-bold text-slate-900 mt-1">
//             {achievements.currentStreak} Days
//           </p>
//         </div>
//       </div>
//     </>
//   )}
// </section>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//           <section className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 sm:p-4 shadow-sm">
//             <div className="flex justify-between items-center mb-6">
//               <div>
//                 <h3 className="text-lg font-bold">Today's Habits</h3>
//                 <p className="text-sm text-slate-500 mt-1">
//                   Track your daily activities
//                 </p>
//               </div>
//               <span className="text-sm bg-violet-50 text-violet-700 px-3 py-1 rounded-full">
//                 {completed} of {habits.length} done
//               </span>
//             </div>

//             {loading ? (
//               <p className="text-center py-10 text-slate-500">
//                 Loading habits...
//               </p>
//             ) : habits.length === 0 ? (
//               <div className="text-center py-12">
//                 <Target size={40} className="mx-auto text-violet-400 mb-3" />
//                 <h4 className="font-semibold">No habits yet</h4>
//                 <p className="text-sm text-slate-500 mt-1">
//                   Add your first habit to get started.
//                 </p>
//               </div>
//             ) : (
//               <div className="space-y-3">
//                 {habits.map((habit) => {
//                   const isDone = habit.completedDates?.some(
//                     (date) =>
//                       getDateKey(new Date(date)) === today
//                   );

//                   return (
//                     <div
//                       key={habit._id}
//                       className="flex items-center justify-between border border-slate-100 rounded-xl p-4 hover:bg-slate-50"
//                     >
//                       <div className="flex items-center gap-3">
//                         <button
//                           onClick={() => toggleHabit(habit._id)}
//                           className={isDone ? "text-emerald-500" : "text-slate-300"}
//                         >
//                           {isDone ? (
//                             <CheckCircle2 size={25} />
//                           ) : (
//                             <Circle size={25} />
//                           )}
//                         </button>

//                         <div>
//                           <h4 className={`font-semibold ${isDone ? "line-through text-slate-400" : "text-slate-800"}`}>
//                             {habit.name}
//                           </h4>
//                           <p className="text-xs text-slate-500 mt-1">
//                             {habit.category} · {habit.frequency}
//                           </p>
//                         </div>
//                       </div>
// <div className="flex items-center gap-1">
//   <button
//     onClick={() => openEditForm(habit)}
//     className="text-slate-400 hover:text-violet-600 p-2"
//     title="Edit Habit"
//   >
//     <Pencil size={18} />
//   </button>

//   <button
//     onClick={() => deleteHabit(habit._id)}
//     className="text-slate-400 hover:text-red-500 p-2"
//     title="Delete Habit"
//   >
//     <Trash2 size={18} />
//   </button>
// </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </section>

//           <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-4 shadow-sm">
//             <div className="flex items-center gap-2 mb-5">
//               <CalendarDays className="text-violet-600" />
//               <h3 className="font-bold text-lg">Daily Overview</h3>
//             </div>

//             <div className="text-center py-5">
//               <div className="relative w-36 h-36 mx-auto rounded-full flex items-center justify-center"
//                 style={{
//                   background: `conic-gradient(#8B5CF6 ${percentage * 3.6}deg, #EDE9FE 0deg)`,
//                 }}
//               >
//                 <div className="bg-white w-28 h-28 rounded-full flex flex-col items-center justify-center">
//                   <span className="text-xlfont-bold text-slate-800">
//                     {percentage}%
//                   </span>
//                   <span className="text-xs text-slate-500">Completed</span>
//                 </div>
//               </div>

//               <p className="font-semibold mt-5">Your daily progress</p>
//               <p className="text-sm text-slate-500 mt-1">
//                 Keep moving forward!
//               </p>
//             </div>

//             <div className="border-t border-slate-100 pt-5 mt-3 space-y-3">
//               <div className="flex justify-between text-sm">
//                 <span className="text-slate-500">Completed</span>
//                 <span className="font-semibold">{completed}</span>
//               </div>
//               <div className="flex justify-between text-sm">
//                 <span className="text-slate-500">Remaining</span>
//                 <span className="font-semibold">
//                   {habits.length - completed}
//                 </span>
//               </div>
//             </div>
//           </section>
//         </div>

//         {showForm && (
//           <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
//             <form
//               onSubmit={addHabit}
//               className="bg-white w-full max-w-md rounded-2xl p-4 space-y-4 shadow-xl"
//             >
//               <h3 className="text-xl font-bold">Create New Habit</h3>

//               <input
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Habit name"
//                 className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
//                 required
//               />

//               <textarea
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 placeholder="Description (optional)"
//                 className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
//               />

//               <select
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//                 className="w-full border border-slate-200 rounded-xl p-3"
//               >
//                 {categories.map((item) => (
//                   <option key={item.name} value={item.name}>
//                     {item.name}
//                   </option>
//                 ))}
//               </select>

//               <div className="flex gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(false)}
//                   className="flex-1 border border-slate-200 rounded-xl py-3"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 bg-violet-600 text-white rounded-xl py-3"
//                 >
//                   Save Habit
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}


// {showEditForm && (
//   <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
//     <form
//       onSubmit={updateHabit}
//       className="bg-white w-full max-w-md rounded-2xl p-4 space-y-4 shadow-xl"
//     >
//       <h3 className="text-xl font-bold">Edit Habit</h3>

//       <input
//         value={editName}
//         onChange={(e) => setEditName(e.target.value)}
//         placeholder="Habit name"
//         className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
//         required
//       />

//       <textarea
//         value={editDescription}
//         onChange={(e) => setEditDescription(e.target.value)}
//         placeholder="Description (optional)"
//         className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
//       />

//       <select
//         value={editCategory}
//         onChange={(e) => setEditCategory(e.target.value)}
//         className="w-full border border-slate-200 rounded-xl p-3"
//       >
//         {categories.map((item) => (
//           <option key={item.name} value={item.name}>
//             {item.name}
//           </option>
//         ))}
//       </select>

//       <div className="flex gap-3">
//         <button
//           type="button"
//           onClick={() => {
//             setShowEditForm(false);
//             setEditingHabitId(null);
//           }}
//           className="flex-1 border border-slate-200 rounded-xl py-3"
//         >
//           Cancel
//         </button>

//         <button
//           type="submit"
//           className="flex-1 bg-violet-600 hover:bg-violet-700 text-white rounded-xl py-3"
//         >
//           Update Habit
//         </button>
//       </div>
//     </form>
//   </div>
// )}

//       </main>
//     </div>
//   );
// }

// function StatCard({ icon: Icon, title, value, color }) {
//   const styles = {
//     violet: "bg-violet-50 text-violet-600",
//     emerald: "bg-emerald-50 text-emerald-600",
//     blue: "bg-blue-50 text-blue-600",
//     orange: "bg-orange-50 text-orange-600",
//   };

//   return (
//     <div className="bg-white border border-slate-200 rounded-2xl p-4">
//       <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${styles[color]}`}>
//         <Icon size={22} />
//       </div>
//       <p className="text-sm text-slate-500 mt-4">{title}</p>
//       <h3 className="text-xl font-bold mt-1">{value}</h3>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import {
  Target,
  Flame,
  CheckCircle2,
  Plus,
  BookOpen,
  Dumbbell,
  Pencil,
  Heart,
  Briefcase,
  Trash2,
  Circle,
  CalendarDays,
  TrendingUp,
  LogOut,
  Settings,
  Sparkles,
  Trophy,
  X,
  ChevronLeft,
  ChevronRight,
  Activity,
} from "lucide-react";

const API = "http://localhost:5000/api/habits";

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("habitflow_token")}`,
});

const categories = [
  { name: "Study", icon: BookOpen },
  { name: "Health", icon: Heart },
  { name: "Fitness", icon: Dumbbell },
  { name: "Personal", icon: Briefcase },
];

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getCompletedDayKeys = (habits) => {
  const dates = new Set();

  habits.forEach((habit) => {
    habit.completedDates?.forEach((date) => {
      dates.add(getDateKey(new Date(date)));
    });
  });

  return dates;
};

const calculateStreaks = (habits) => {
  const completedDays = getCompletedDayKeys(habits);

  if (!completedDays.size) return { current: 0, best: 0 };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  let current = 0;
  const startDate = completedDays.has(getDateKey(today))
    ? today
    : yesterday;

  let checkDate = new Date(startDate);

  while (completedDays.has(getDateKey(checkDate))) {
    current++;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  const sortedDates = [...completedDays].sort();
  let best = 0;
  let streak = 0;
  let previousDate = null;

  sortedDates.forEach((dateKey) => {
    const date = new Date(`${dateKey}T00:00:00`);

    if (previousDate) {
      const difference =
        (date - previousDate) / (1000 * 60 * 60 * 24);

      streak = difference === 1 ? streak + 1 : 1;
    } else {
      streak = 1;
    }

    best = Math.max(best, streak);
    previousDate = date;
  });

  return { current, best };
};

export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);

  const [editingHabitId, setEditingHabitId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategory, setEditCategory] = useState("Personal");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Personal");
  const [description, setDescription] = useState("");

  const [achievements, setAchievements] = useState(null);
  const [achievementLoading, setAchievementLoading] = useState(true);

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(getDateKey(new Date()));

  const today = getDateKey(new Date());

  const completed = habits.filter((habit) =>
    habit.completedDates?.some(
      (date) => getDateKey(new Date(date)) === today
    )
  ).length;

  const percentage = habits.length
    ? Math.round((completed / habits.length) * 100)
    : 0;

  const streaks = calculateStreaks(habits);

  const user = JSON.parse(
    localStorage.getItem("habitflow_user") || "{}"
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const calendarDays = Array.from(
    { length: firstDay + daysInMonth },
    (_, index) => index < firstDay ? null : index - firstDay + 1
  );

  const selectedHabits = habits.filter((habit) =>
    habit.completedDates?.some(
      (date) => getDateKey(new Date(date)) === selectedDate
    )
  );

  const selectedDateLabel = new Date(
    `${selectedDate}T00:00:00`
  ).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const weeklyData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    const key = getDateKey(date);

    const dayCompleted = habits.filter((habit) =>
      habit.completedDates?.some(
        (completedDate) => getDateKey(new Date(completedDate)) === key
      )
    ).length;

    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      completed: dayCompleted,
      percentage: habits.length
        ? Math.round((dayCompleted / habits.length) * 100)
        : 0,
      date: key,
    };
  });

  const fetchHabits = async () => {
    try {
      const response = await fetch(API, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Failed to load habits");

      if (data.success) setHabits(data.habits);
    } catch (error) {
      console.error("Failed to load habits:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAchievements = async () => {
    try {
      const response = await fetch(`${API}/achievements`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (response.ok && data.success) setAchievements(data);
    } catch (error) {
      console.error("Failed to load achievements:", error);
    } finally {
      setAchievementLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
    fetchAchievements();
  }, []);

  const addHabit = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          name: name.trim(),
          description,
          category,
          frequency: "Daily",
          color: "#8B5CF6",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to add habit");
      }

      setName("");
      setDescription("");
      setCategory("Personal");
      setShowForm(false);
      fetchHabits();
    } catch (error) {
      alert(error.message);
    }
  };

  const openEditForm = (habit) => {
    setEditingHabitId(habit._id);
    setEditName(habit.name);
    setEditDescription(habit.description || "");
    setEditCategory(habit.category || "Personal");
    setShowEditForm(true);
  };

  const updateHabit = async (e) => {
    e.preventDefault();

    if (!editName.trim()) {
      alert("Habit name is required");
      return;
    }

    try {
      const response = await fetch(`${API}/${editingHabitId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          name: editName.trim(),
          description: editDescription,
          category: editCategory,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update habit");
      }

      setHabits((previous) =>
        previous.map((habit) =>
          habit._id === editingHabitId ? data.habit : habit
        )
      );

      setShowEditForm(false);
      setEditingHabitId(null);
      alert("Habit updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const toggleHabit = async (id) => {
    try {
      const response = await fetch(`${API}/${id}/checkin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ date: today }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Unable to update habit");
        return;
      }

      setHabits((previous) =>
        previous.map((habit) =>
          habit._id === id ? data.habit : habit
        )
      );

      fetchAchievements();
    } catch (error) {
      alert("Unable to update habit");
    }
  };

  const deleteHabit = async (id) => {
    if (!window.confirm("Delete this habit?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete habit");
      }

      setHabits((previous) =>
        previous.filter((habit) => habit._id !== id)
      );

      fetchAchievements();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("habitflow_token");
    localStorage.removeItem("habitflow_user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-[#F7F7FC] text-slate-800">

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/70">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="bg-violet-600 text-white p-2.5 rounded-2xl shadow-lg shadow-violet-200">
              <Target size={24} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                Habit<span className="text-violet-600">Flow</span>
              </h1>
              <p className="text-xs text-slate-400">Your daily growth companion</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:block text-right">
              <p className="text-sm font-bold">{user.name || "User"}</p>
              <p className="text-xs text-slate-400">{user.email || ""}</p>
            </div>

            <button
              onClick={() => window.location.href = "/profile"}
              className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-violet-50 text-violet-700 hover:bg-violet-100 font-semibold text-sm transition"
            >
              <Settings size={17} />
              <span className="hidden sm:inline">Profile</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl border border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 font-semibold text-sm transition"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="w-full max-w-none mx-auto px-4 sm:px-6 py-8">

        {/* WELCOME SECTION */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-violet-600 text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles size={15} />
              Your personal workspace
            </div>

            <h2 className="text-xlsm:text-4xl font-extrabold tracking-tight text-slate-900">
              Good morning, {user.name?.split(" ")[0] || "there"}! 👋
            </h2>

            <p className="text-slate-500 mt-2">
              Every small step brings you closer to your goals.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-6 py-3.5 rounded-2xl font-bold shadow-lg shadow-violet-200 transition hover:-translate-y-0.5"
          >
            <Plus size={20} />
            Create New Habit
          </button>
        </section>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

          <StatCard
            icon={Target}
            title="Total Habits"
            value={habits.length}
            subtitle="Your active goals"
            color="violet"
          />

          <StatCard
            icon={CheckCircle2}
            title="Completed Today"
            value={`${completed}/${habits.length}`}
            subtitle="Daily achievements"
            color="emerald"
          />

          <StatCard
            icon={TrendingUp}
            title="Daily Progress"
            value={`${percentage}%`}
            subtitle="Today's performance"
            color="blue"
          />

          <StatCard
            icon={Flame}
            title="Current Streak"
            value={`${streaks.current} Days`}
            subtitle="Keep the fire alive"
            color="orange"
          />

        </div>

        {/* MAIN CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

          {/* HABIT LIST */}
          <section className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-4 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Today's Habits
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  One step at a time, one day at a time.
                </p>
              </div>

              <span className="px-4 py-2 rounded-xl bg-violet-50 text-violet-700 text-sm font-bold">
                {completed} / {habits.length} Done
              </span>
            </div>

            {loading ? (
              <div className="py-12 text-center text-slate-400">
                Loading your habits...
              </div>
            ) : habits.length === 0 ? (
              <div className="text-center py-12 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
                <div className="w-16 h-16 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center mx-auto mb-4">
                  <Target size={30} />
                </div>
                <h4 className="font-bold text-slate-800">No habits yet</h4>
                <p className="text-sm text-slate-400 mt-2">
                  Create your first habit and start growing.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-5 text-violet-600 font-bold text-sm hover:underline"
                >
                  + Add your first habit
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {habits.map((habit) => {
                  const isDone = habit.completedDates?.some(
                    (date) => getDateKey(new Date(date)) === today
                  );

                  const CategoryIcon =
                    categories.find((item) => item.name === habit.category)?.icon || Briefcase;

                  return (
                    <div
                      key={habit._id}
                      className={`group flex items-center justify-between gap-3 p-4 rounded-2xl border transition-all ${
                        isDone
                          ? "bg-emerald-50/50 border-emerald-100"
                          : "bg-white border-slate-100 hover:border-violet-200 hover:bg-violet-50/30"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <button
                          onClick={() => toggleHabit(habit._id)}
                          className={`shrink-0 transition ${
                            isDone
                              ? "text-emerald-500"
                              : "text-slate-300 hover:text-violet-500"
                          }`}
                          aria-label="Toggle habit completion"
                        >
                          {isDone
                            ? <CheckCircle2 size={27} />
                            : <Circle size={27} />}
                        </button>

                        <div className="w-11 h-11 shrink-0 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                          <CategoryIcon size={21} />
                        </div>

                        <div className="min-w-0">
                          <h4 className={`font-bold truncate ${
                            isDone ? "line-through text-slate-400" : "text-slate-800"
                          }`}>
                            {habit.name}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1">
                            {habit.category} · {habit.frequency}
                          </p>
                          {habit.description && (
                            <p className="text-xs text-slate-400 mt-1 truncate">
                              {habit.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center shrink-0">
                        <button
                          onClick={() => openEditForm(habit)}
                          className="p-2 rounded-lg text-slate-400 hover:text-violet-600 hover:bg-violet-100 transition"
                          title="Edit habit"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => deleteHabit(habit._id)}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                          title="Delete habit"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* DAILY OVERVIEW */}
          <section className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                <Activity size={21} />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900">Daily Overview</h3>
                <p className="text-xs text-slate-400">Your daily performance</p>
              </div>
            </div>

            <div
              className="relative w-48 h-48 mx-auto rounded-full flex items-center justify-center"
              style={{
                background: `conic-gradient(#8B5CF6 ${percentage * 3.6}deg, #F1EDFF 0deg)`,
              }}
            >
              <div className="bg-white w-40 h-40 rounded-full flex flex-col items-center justify-center shadow-inner">
                <span className="text-4xl font-extrabold text-slate-900">
                  {percentage}%
                </span>
                <span className="text-xs font-semibold text-slate-400 mt-1">
                  Completed
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Completed habits</span>
                <span className="font-bold text-emerald-600">{completed}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Remaining habits</span>
                <span className="font-bold text-slate-800">
                  {habits.length - completed}
                </span>
              </div>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-violet-500 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="text-center text-xs text-slate-400">
                {percentage === 100 && habits.length > 0
                  ? "Amazing! All habits completed today! 🎉"
                  : "Keep going. You're making progress!"}
              </p>
            </div>
          </section>
        </div>

        {/* MONTHLY CALENDAR */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-4 mb-6 shadow-sm">

          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Monthly Calendar
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Your daily consistency at a glance
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <CalendarDays size={23} />
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-violet-50 hover:text-violet-600 transition"
            >
              <ChevronLeft size={20} />
            </button>

            <h4 className="font-extrabold text-lg text-slate-800">
              {currentMonth.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h4>

            <button
              onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-violet-50 hover:text-violet-600 transition"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-3">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-xs font-bold text-slate-400">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, index) => {
              if (!day) return <div key={`empty-${index}`} />;

              const dateKey = getDateKey(new Date(year, month, day));
              const isToday = dateKey === today;
              const isSelected = dateKey === selectedDate;

              const isCompleted = habits.some((habit) =>
                habit.completedDates?.some(
                  (date) => getDateKey(new Date(date)) === dateKey
                )
              );

              return (
                <button
                  key={dateKey}
                  onClick={() => setSelectedDate(dateKey)}
                  className={`relative h-11 sm:h-12 rounded-xl text-sm font-semibold transition ${
                    isSelected
                      ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                      : isToday
                      ? "border-2 border-violet-500 text-violet-700 bg-violet-50"
                      : "text-slate-600 hover:bg-violet-50"
                  }`}
                >
                  {day}
                  {isCompleted && (
                    <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                      isSelected ? "bg-white" : "bg-emerald-500"
                    }`} />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex justify-between items-center gap-3">
              <div>
                <h4 className="font-bold text-slate-800">
                  {selectedDateLabel}
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  {selectedHabits.length} of {habits.length} habits completed
                </p>
              </div>
              <span className="text-sm font-bold text-violet-600">
                {habits.length
                  ? Math.round((selectedHabits.length / habits.length) * 100)
                  : 0}%
              </span>
            </div>

            <div className="h-2 bg-slate-100 rounded-full overflow-hidden mt-4">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{
                  width: `${habits.length
                    ? (selectedHabits.length / habits.length) * 100
                    : 0}%`,
                }}
              />
            </div>

            {selectedHabits.length > 0 ? (
              <div className="mt-4 space-y-2">
                {selectedHabits.map((habit) => (
                  <div key={habit._id} className="flex items-center gap-2 text-sm text-emerald-700">
                    <CheckCircle2 size={17} />
                    {habit.name}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400 mt-4">
                No completed habits on this date.
              </p>
            )}
          </div>
        </section>

        {/* WEEKLY PROGRESS */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-4 mb-6 shadow-sm">

          <div className="flex items-center justify-between mb-7">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Weekly Progress
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Your performance over the last 7 days
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <TrendingUp size={22} />
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end">
            {weeklyData.map((item) => (
              <div key={item.date} className="text-center min-w-0">
                <p className="text-xs font-bold text-slate-500 mb-2">
                  {item.percentage}%
                </p>

                <div className="h-28 sm:h-36 bg-slate-100 rounded-xl flex items-end overflow-hidden">
                  <div
                    className="w-full bg-gradient-to-t from-violet-700 to-violet-400 rounded-xl transition-all duration-500"
                    style={{
                      height: `${item.percentage}%`,
                      minHeight: item.percentage > 0 ? "6px" : "0px",
                    }}
                  />
                </div>

                <p className="text-xs font-semibold text-slate-400 mt-3">
                  {item.day}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* STREAK OVERVIEW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

          <div className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100 border border-orange-100 rounded-2xl p-4">
            <div className="absolute -right-5 -top-4 text-orange-200 opacity-50">
              <Flame size={120} />
            </div>

            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white text-orange-500 flex items-center justify-center shadow-sm">
                <Flame size={30} />
              </div>
              <div>
                <p className="text-sm font-semibold text-orange-700">
                  Current Streak
                </p>
                <h3 className="text-xlfont-extrabold text-orange-900">
                  {streaks.current} Days
                </h3>
              </div>
            </div>

            <p className="relative text-sm text-orange-700 mt-5">
              Keep your consistency going!
            </p>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-violet-50 to-purple-100 border border-violet-100 rounded-2xl p-4">
            <div className="absolute -right-5 -top-4 text-violet-200 opacity-50">
              <Trophy size={120} />
            </div>

            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white text-violet-600 flex items-center justify-center shadow-sm">
                <Trophy size={29} />
              </div>
              <div>
                <p className="text-sm font-semibold text-violet-700">
                  Best Streak
                </p>
                <h3 className="text-xlfont-extrabold text-violet-900">
                  {streaks.best} Days
                </h3>
              </div>
            </div>

            <p className="relative text-sm text-violet-700 mt-5">
              Your longest consistency record
            </p>
          </div>
        </div>

        {/* ACHIEVEMENT BADGES */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-4 mb-6 shadow-sm">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Trophy className="text-violet-600" size={22} />
                <h3 className="text-xl font-extrabold text-slate-900">
                  Achievement Badges
                </h3>
              </div>
              <p className="text-sm text-slate-400 mt-2">
                Celebrate every milestone in your journey
              </p>
            </div>

            <div className="px-4 py-2.5 bg-violet-50 text-violet-700 rounded-xl text-sm font-bold">
              {achievementLoading
                ? "Loading badges..."
                : `${achievements?.unlockedCount || 0} / ${achievements?.totalBadges || 5} Unlocked`}
            </div>
          </div>

          {achievementLoading ? (
            <p className="text-center py-8 text-slate-400">
              Loading achievements...
            </p>
          ) : !achievements ? (
            <p className="text-center py-8 text-slate-400">
              Unable to load achievements. Please refresh.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {achievements.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`rounded-2xl border p-4 transition hover:-translate-y-1 ${
                      badge.earned
                        ? "border-violet-200 bg-violet-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xl${
                        badge.earned ? "" : "grayscale opacity-40"
                      }`}>
                        {badge.icon}
                      </span>

                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        badge.earned
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-500"
                      }`}>
                        {badge.earned ? "Unlocked" : "Locked"}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 mt-4">
                      {badge.title}
                    </h4>

                    <p className="text-xs text-slate-500 mt-1 min-h-8">
                      {badge.description}
                    </p>

                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-slate-500 mb-2">
                        <span>Progress</span>
                        <span>
                          {badge.progress} / {badge.requirement}
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            badge.earned ? "bg-emerald-500" : "bg-violet-500"
                          }`}
                          style={{
                            width: `${Math.min(
                              (badge.progress / badge.requirement) * 100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Total Check-ins</p>
                  <p className="text-xlfont-extrabold text-slate-900 mt-2">
                    {achievements.totalCheckins}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">
                    Achievement Streak
                  </p>
                  <p className="text-xlfont-extrabold text-slate-900 mt-2">
                    {achievements.currentStreak} Days
                  </p>
                </div>
              </div>
            </>
          )}
        </section>

        {/* ADD HABIT MODAL */}
        {showForm && (
          <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={addHabit}
              className="bg-white w-full max-w-md rounded-2xl p-4 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Create New Habit
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Start building a better routine.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-500"
                >
                  <X size={20} />
                </button>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Habit Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Read for 30 minutes"
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-50"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add a short description..."
                  rows={3}
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-50 resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-violet-500 bg-white"
                >
                  {categories.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-slate-200 rounded-xl py-3 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-violet-600 hover:bg-violet-700 text-white rounded-xl py-3 font-bold shadow-lg shadow-violet-200 transition"
                >
                  Save Habit
                </button>
              </div>
            </form>
          </div>
        )}

        {/* EDIT HABIT MODAL */}
        {showEditForm && (
          <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={updateHabit}
              className="bg-white w-full max-w-md rounded-2xl p-4 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Edit Habit
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Update your habit details.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditForm(false);
                    setEditingHabitId(null);
                  }}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-500"
                >
                  <X size={20} />
                </button>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Habit Name
                </label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Habit name"
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-50"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Description
                </label>
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  placeholder="Description (optional)"
                  rows={3}
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-50 resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700">
                  Category
                </label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full mt-2 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-violet-500 bg-white"
                >
                  {categories.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditForm(false);
                    setEditingHabitId(null);
                  }}
                  className="flex-1 border border-slate-200 rounded-xl py-3 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-violet-600 hover:bg-violet-700 text-white rounded-xl py-3 font-bold shadow-lg shadow-violet-200 transition"
                >
                  Update Habit
                </button>
              </div>
            </form>
          </div>
        )}

      </main>
    </div>
  );
}

function StatCard({ icon: Icon, title, value, subtitle, color }) {
  const styles = {
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300">
      <div className="flex items-center justify-between">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${styles[color]}`}>
          <Icon size={23} />
        </div>
        <span className="text-xs font-semibold text-slate-400">
          HabitFlow
        </span>
      </div>

      <p className="text-sm font-medium text-slate-500 mt-5">
        {title}
      </p>

      <h3 className="text-xlfont-extrabold text-slate-900 mt-1">
        {value}
      </h3>

      <p className="text-xs text-slate-400 mt-2">
        {subtitle}
      </p>
    </div>
  );
}
