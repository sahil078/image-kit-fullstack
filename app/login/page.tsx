"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

function LoginPage() {
    const router  = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLElement>) => {
      e.preventDefault();
      // Handle login logic here

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if(result?.error) {
        console.log("Login failed:", result.error);
      }else{
        router.push("/");
      }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300">
  <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
    <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
      Login Page
    </h1>

    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
      />
      <button
        type="submit"
        className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg shadow-md transition"
      >
        Login
      </button>
    </form>

    <div className="mt-6 text-center text-gray-600">
      Don`t have an account?{" "}
      <button
        onClick={() => router.push("/register")}
        className="text-indigo-500 hover:underline font-medium"
      >
        Register
      </button>
    </div>
  </div>
</div>

  );
}
export default LoginPage;