import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiCall, setAuthToken } from '../../utils/api';

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // TODO: Connect to backend auth
        navigate('/app');
    };

    return (
        <div className="w-full max-w-5xl flex flex-col md:flex-row overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/10 bg-surface-container-lowest">
            {/* Left side image */}
            <div className="hidden md:block md:w-1/2 relative min-h-[600px]">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')" }}
                ></div>
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
                <div className="absolute bottom-12 left-12 right-12 text-surface-container-lowest">
                    <h2 className="text-3xl font-semibold tracking-tight mb-4 leading-tight">Your companion, redefined.</h2>
                    <p className="text-lg opacity-90 font-light leading-relaxed">Experience an AI that understands your personality, tracks your goals, and supports your wellbeing.</p>
                </div>
            </div>

            {/* Right side form */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center py-16 px-8 md:px-16 bg-surface-container-lowest">
                <div className="w-full max-w-md">
                    <div className="flex items-center gap-3 mb-12">
                        <div className="w-10 h-10 agent-gradient rounded-xl flex items-center justify-center text-on-primary">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tighter text-on-surface">Friend Agent</span>
                    </div>

                    <div className="mb-10">
                        <h1 className="text-2xl font-semibold text-on-surface tracking-tight mb-2">Welcome back</h1>
                        <p className="text-on-surface-variant/70 text-sm">Please enter your credentials to access your account.</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div className="space-y-2">
                            <label className="block text-xs font-semibold uppercase tracking-widest text-on-surface-variant/80 ml-1" htmlFor="email">Email Address</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-sm">mail</span>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="w-full pl-11 pr-4 py-4 bg-surface-container-low rounded-xl border-none text-sm placeholder:text-outline/50 transition-all focus:bg-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="block text-xs font-semibold uppercase tracking-widest text-on-surface-variant/80" htmlFor="password">Password</label>
                                <a className="text-xs font-medium text-primary hover:text-primary-dim transition-colors" href="#">Forgot Password?</a>
                            </div>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-sm">lock</span>
                                <input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="w-full pl-11 pr-4 py-4 bg-surface-container-low rounded-xl border-none text-sm placeholder:text-outline/50 transition-all focus:bg-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full py-4 agent-gradient text-on-primary font-semibold rounded-xl text-sm transition-transform active:scale-[0.98] shadow-lg shadow-primary/10"
                            >
                                Sign In
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="mt-10 text-sm text-on-surface-variant/70">
                            Don't have an account?{' '}
                            <Link className="text-primary font-semibold hover:underline decoration-2 underline-offset-4" to="/signup">Create Account</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
