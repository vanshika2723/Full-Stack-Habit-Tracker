
import { useNavigate } from "react-router-dom";
import {
  Target,
  Flame,
  TrendingUp,
  CalendarDays,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Trophy,
  ShieldCheck,
} from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Target,
      title: "Track Your Habits",
      description:
        "Create daily habits and build routines that make your life better.",
      color: "bg-violet-100 text-violet-600",
    },
    {
      icon: Flame,
      title: "Build Streaks",
      description:
        "Stay consistent, maintain streaks and celebrate your progress.",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description:
        "Understand your growth with weekly and monthly progress reports.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: CalendarDays,
      title: "Daily Planning",
      description:
        "Organize your habits and keep your daily goals on track.",
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description: "Sign up and create your personal HabitFlow account.",
      icon: ShieldCheck,
    },
    {
      number: "02",
      title: "Add Daily Habits",
      description: "Choose the habits and goals you want to achieve.",
      icon: Target,
    },
    {
      number: "03",
      title: "Track Your Growth",
      description: "Complete habits and watch your progress grow.",
      icon: Trophy,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-100">
        <div className="w-full max-w-none mx-auto px-5 lg:px-8 h-[76px] flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="bg-violet-600 text-white p-2.5 rounded-xl shadow-md shadow-violet-200">
              <Target size={23} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                HabitFlow
              </h1>
              <p className="text-[11px] text-slate-400">
                Build better habits, every day
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
            <a href="#home" className="hover:text-violet-600 transition">Home</a>
            <a href="#features" className="hover:text-violet-600 transition">Features</a>
            <a href="#how-it-works" className="hover:text-violet-600 transition">How It Works</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="hidden sm:block px-4 py-2 text-sm font-bold text-slate-600 hover:text-violet-600"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/register")}
              className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-violet-200 transition"
            >
              Get Started <ArrowRight size={16} className="inline ml-1" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-blue-50"
      >
        <div className="absolute top-10 right-0 w-72 h-72 bg-violet-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl" />

        <div className="relative w-full max-w-none mx-auto px-5 lg:px-8 py-14 md:py-20 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* HERO CONTENT */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-violet-100 text-violet-700 px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm mb-6">
              <Sparkles size={16} />
              Your journey to a better you
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.12] tracking-tight text-slate-900">
              Small Habits.
              <span className="block text-violet-600 mt-1">
                Big Changes.
              </span>
            </h2>

            <p className="text-slate-500 text-base sm:text-lg leading-relaxed mt-6 max-w-lg">
              Build consistency, achieve your daily goals and become the best
              version of yourself with HabitFlow.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={() => navigate("/register")}
                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-6 py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-violet-200 transition hover:-translate-y-0.5"
              >
                Start Building Habits
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate("/login")}
                className="px-6 py-3.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 hover:border-violet-400 hover:text-violet-600 transition"
              >
                Login
              </button>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-3 mt-8 text-xs sm:text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Easy tracking
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Daily progress
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Build consistency
              </span>
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="relative max-w-lg w-full mx-auto">
            <div className="absolute -inset-4 bg-violet-200/50 rounded-[2rem] blur-2xl" />

            <div className="relative bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xl shadow-violet-100/70">

              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs font-semibold text-slate-400">
                    YOUR DASHBOARD
                  </p>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                    Today's Progress
                  </h3>
                </div>

                <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
                  <Target size={23} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-violet-50 rounded-2xl p-4">
                  <Target className="text-violet-600 mb-3" size={21} />
                  <p className="text-xs text-slate-500">Total Habits</p>
                  <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                    05
                  </h3>
                </div>

                <div className="bg-emerald-50 rounded-2xl p-4">
                  <CheckCircle2 className="text-emerald-600 mb-3" size={21} />
                  <p className="text-xs text-slate-500">Completed</p>
                  <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                    03
                  </h3>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-bold text-slate-700">
                    Daily Progress
                  </span>
                  <span className="text-sm font-extrabold text-violet-600">
                    60%
                  </span>
                </div>

                <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full w-3/5 bg-violet-600 rounded-full" />
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {["Read 20 Pages", "Morning Exercise", "Drink More Water"].map(
                  (habit, index) => (
                    <div
                      key={habit}
                      className="flex items-center justify-between border border-slate-100 rounded-xl px-4 py-3"
                    >
                      <span className="text-sm font-semibold text-slate-700">
                        {habit}
                      </span>
                      <CheckCircle2
                        size={19}
                        className={
                          index < 2
                            ? "text-emerald-500"
                            : "text-slate-300"
                        }
                      />
                    </div>
                  )
                )}
              </div>

              <div className="flex items-center gap-3 mt-4 bg-orange-50 p-3.5 rounded-xl">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Flame className="text-orange-500" size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-orange-800">
                    7 Day Streak!
                  </p>
                  <p className="text-xs text-orange-700">
                    Keep your consistency going.
                  </p>
                </div>
                <Sparkles className="ml-auto text-orange-400" size={18} />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-16 md:py-20 px-5 lg:px-8">
        <div className="w-full max-w-none mx-auto">

          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-violet-600 font-extrabold text-xs tracking-widest">
              POWERFUL FEATURES
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Everything You Need to Grow
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-3">
              Simple tools to help you stay focused, consistent and motivated.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group border border-slate-200 rounded-2xl p-5 bg-white hover:border-violet-200 hover:shadow-lg hover:-translate-y-1 transition duration-300"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${feature.color}`}>
                    <Icon size={22} />
                  </div>

                  <h3 className="font-bold text-base text-slate-900 mt-5">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed mt-2">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-slate-50 border-y border-slate-100 py-16 md:py-20 px-5 lg:px-8"
      >
        <div className="w-full max-w-none mx-auto">

          <div className="text-center mb-10">
            <p className="text-violet-600 font-extrabold text-xs tracking-widest">
              GET STARTED
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Three Steps to Better Habits
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold text-violet-200">
                      {step.number}
                    </span>
                    <div className="bg-violet-50 text-violet-600 p-3 rounded-xl">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mt-5">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed mt-2">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-5 lg:px-8">
        <div className="max-w-6xl mx-auto relative overflow-hidden bg-violet-600 rounded-3xl text-center text-white px-6 py-12 sm:py-14">
          <div className="absolute -top-16 -right-10 w-52 h-52 bg-white/10 rounded-full" />
          <div className="absolute -bottom-24 -left-10 w-64 h-64 bg-white/10 rounded-full" />

          <div className="relative">
            <div className="inline-flex bg-white/15 p-3 rounded-2xl mb-5">
              <Zap size={25} />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Your Better Routine Starts Today.
            </h2>

            <p className="text-violet-100 text-sm sm:text-base mt-4 max-w-xl mx-auto">
              Start small, stay consistent and make every day count.
            </p>

            <button
              onClick={() => navigate("/register")}
              className="mt-7 bg-white text-violet-700 px-7 py-3.5 rounded-xl text-sm font-extrabold hover:bg-violet-50 transition shadow-lg"
            >
              Create Free Account
              <ArrowRight size={17} className="inline ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 py-7 px-5 lg:px-8">
        <div className="w-full max-w-none mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-violet-600 text-white p-2 rounded-lg">
              <Target size={19} />
            </div>
            <span className="font-extrabold text-lg">HabitFlow</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 text-center">
            © {new Date().getFullYear()} HabitFlow. Build better habits, every day.
          </p>
        </div>
      </footer>

    </div>
  );
}
