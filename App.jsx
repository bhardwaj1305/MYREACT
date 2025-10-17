// App.jsx
import React, { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = password.length >= 6;
  const formValid = emailValid && passwordValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!formValid) return;
    // replace with real login logic
    alert(`Logged in!\nEmail: ${email}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 via-indigo-50 to-white">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              placeholder="you@example.com"
              className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-300
                ${touched.email && !emailValid ? "border-red-400" : "border-gray-200"}`}
            />
            {touched.email && !emailValid && (
              <p className="text-red-500 text-xs mt-1">Enter a valid email.</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              placeholder="At least 6 characters"
              className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-300
                ${touched.password && !passwordValid ? "border-red-400" : "border-gray-200"}`}
            />
            {touched.password && !passwordValid && (
              <p className="text-red-500 text-xs mt-1">Password must be 6+ chars.</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!formValid}
            className={`w-full py-2 rounded-lg text-white font-semibold transition-all
              ${formValid ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-300 cursor-not-allowed"}`}
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-4">
          Forgot password? • Create account
        </p>
      </div>
    </div>
  );
}
