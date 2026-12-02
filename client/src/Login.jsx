
import { useState } from "react";
import { Target, Eye, EyeOff, ArrowRight } from "lucide-react";

const API = `${import.meta.env.VITE_API_URL}/auth`;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("habitflow_token", data.token);
      localStorage.setItem("habitflow_user", JSON.stringify(data.user));

      window.location.href = "/dashboard";
    } catch (error) {
      setError(error.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

        <div className="flex flex-col items-center mb-8">
          <div className="bg-violet-600 text-white p-3 rounded-2xl">
            <Target size={30} />
          </div>

          <h1 className="text-xl font-bold mt-4 text-slate-900">
            Welcome Back!
          </h1>

          <p className="text-slate-500 text-sm mt-2">
            Login to continue your habit journey.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-violet-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full border border-slate-200 rounded-xl p-3 pr-12 outline-none focus:border-violet-500"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white rounded-xl p-3 font-semibold flex items-center justify-center gap-2"
          >
            {loading ? "Logging in..." : "Login"}
            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        <p className="text-center text-sm text-slate-500 mt-7">
          New to HabitFlow?{" "}
          <a
            href="/register"
            className="text-violet-600 font-semibold hover:underline"
          >
            Create Account
          </a>
        </p>

      </div>
    </div>
  );
}
