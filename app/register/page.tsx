"use client";

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
function RegisterPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLElement>) => {
        e.preventDefault();
        // Handle registration logic here
        if (password !== confirmPassword) {
            console.log("Passwords do not match");
            return;
        }

        try {
            const res = await fetch("http://localhost:3000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            })

            if (res.ok) {
                console.log("User registered successfully");
                router.push("/login");
            } else {
                const errorData = await res.json();
                console.log("Registration failed:", errorData.message);
            }

        } catch (err) {
            console.log("Registration Error", err);
        }
    }

    const handleNavigateLogin = () => {
        router.push("/login");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300">
            <div className="h-fit max-h-1/2 w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
                <div className="bg-gradient-to-r from-primary to-secondary px-6">
                    <h1 className="text-gray-600 text-2xl font-bold text-center">Create Your Account</h1>
                </div>

                <div className="px-8 py-3">
                    <form id="registerForm">
                        <div className="mb-5">
                            <label htmlFor='email' className="block text-dark text-sm font-medium mb-2">Email</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="far fa-envelope text-gray-400"></i>
                                </div>
                                <input
                                    type='email'
                                    id='email'
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    className="input-field w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder='Enter your Email...'
                                />
                            </div>
                        </div>

                        <div className="mb-5">
                            <label htmlFor='password' className="block text-dark text-sm font-medium mb-2">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="fas fa-lock text-gray-400"></i>
                                </div>
                                <input
                                    type='password'
                                    id='password'
                                    onChange={(e) => setPassword(e.target.value)}
                                    value={password}
                                    className="input-field w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder='Enter your Password...'
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center password-toggle">
                                    <i className="far fa-eye-slash text-gray-400"></i>
                                </div>
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                                <p>Must be at least 8 characters</p>
                            </div>
                        </div>

                        <div className="mb-6">
                            <label htmlFor='confirmPassword' className="block text-dark text-sm font-medium mb-2">Confirm Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="fas fa-lock text-gray-400"></i>
                                </div>
                                <input
                                    type='password'
                                    id='confirmPassword'
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    value={confirmPassword}
                                    className="input-field w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder='Confirm your Password...'
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center password-toggle">
                                    <i className="far fa-eye-slash text-gray-400"></i>
                                </div>
                            </div>
                        </div>

                        <div className="mb-6 flex items-center">
                            <input
                                type="checkbox"
                                id="terms"
                                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                            />
                            <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                                I agree to the <a href="#" className="text-primary font-medium hover:underline">Terms and Conditions</a>
                            </label>
                        </div>

                        <button
                            onClick={handleSubmit}
                            type='submit'
                            className="bg-blue-600 hover:bg-blue-700 w-full py-3 px-4 rounded-lg text-white font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                        >
                            Register Now
                        </button>
                    </form>

                    <div className="text-center">
                        <p className="text-dark">
                            Already have an account?
                            <span onClick={handleNavigateLogin} className="cursor-pointer ml-2 text-primary font-semibold hover:underline focus:outline-none">Login</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default RegisterPage;