"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (!res.ok) throw new Error(data.message || "Invalid login");

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      router.push("/dashboard");
    } catch (err) {
      setError("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 via-pink-400 to-red-400">
      <form
        onSubmit={handleLogin}
        className="bg-white rounded-2xl shadow-2xl p-10 w-96 transform hover:scale-105 transition-transform duration-300"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-gradient bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
          Login
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center font-semibold">{error}</p>
        )}

        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border-2 border-purple-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none bg-purple-50 text-purple-900 placeholder-purple-500 transition-all duration-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border-2 border-pink-300 rounded-lg focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none bg-pink-50 text-pink-900 placeholder-pink-500 transition-all duration-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-lg shadow-lg hover:from-pink-500 hover:to-purple-500 transition-colors duration-300"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Forgot your password?{" "}
          <span className="text-purple-500 font-semibold cursor-pointer hover:underline">
            Reset
          </span>
        </p>
      </form>
    </div>
  );
}
