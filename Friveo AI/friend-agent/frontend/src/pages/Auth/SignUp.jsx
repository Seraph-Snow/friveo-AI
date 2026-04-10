import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiCall, setAuthToken } from '../../utils/api';

export default function SignUp() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords don't match");
            return;
        }

        try {
            const data = await apiCall('/auth/register', 'POST', {
                email,
                password,
                display_name: name
            });
            if (data.access_token) {
                setAuthToken(data.access_token);
                navigate('/onboarding/choose-agent');
            }
        } catch (error) {
            alert(error.message || 'Registration failed');
        }
    };

    return (
        <div className="w-full max-w-5xl flex flex-col md:flex-row overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/10 bg-surface-container-lowest relative">
            <div className="hidden lg:block w-1/2 h-full bg-surface-container-low min-h-[700px] relative overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                    <img
                        className="w-full h-full object-cover grayscale mix-blend-multiply"
                        src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
                        alt="Minimalist architectural interior"
                    />
                </div>
                <div className="relative z-10 h-full flex flex-col justify-center px-12 md:px-20 space-y-8">
                    <div className="space-y-2">
                        <span className="text-primary font-medium tracking-[0.2em] uppercase text-xs">The Serene Concierge</span>
                        <h1 className="text-5xl font-bold tracking-tighter text-on-surface leading-tight">Friend Agent</h1>
                    </div>
                    <p className="text-lg text-on-surface-variant leading-relaxed max-w-md">
                        Experience a digital environment crafted for architectural calm. Connect with intelligence designed with intentionality and support.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full agent-gradient flex items-center justify-center text-on-primary shadow-lg shadow-primary/10">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Self-Hosted Security</p>
                            <p className="text-xs text-on-surface-variant">Local LLM inference</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center py-16 px-8 md:px-12 bg-surface-container-lowest z-10">
                <div className="w-full max-w-md">
                    <header className="mb-10 space-y-2">
                        <h2 className="text-2xl font-semibold text-on-surface tracking-tight">Create your account</h2>
                        <p className="text-on-surface-variant text-sm">Welcome to a more peaceful way of managing wealth.</p>
                    </header>

                    <form className="space-y-6" onSubmit={handleRegister}>
                        <div className="space-y-1.5">
                            <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-widest ml-1" htmlFor="name">Full Name</label>
                            <div className="relative group">
                                <input
                                    className="w-full bg-surface-container-high border-none rounded-xl py-4 px-5 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                                    id="name"
                                    type="text"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    placeholder="Elias Thorne"
                                    required
                                />
                                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">person</span>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-widest ml-1" htmlFor="email">Email Address</label>
                            <div className="relative group">
                                <input
                                    className="w-full bg-surface-container-high border-none rounded-xl py-4 px-5 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="elias@example.com"
                                    required
                                />
                                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-widest ml-1" htmlFor="password">Password</label>
                                <div className="relative group">
                                    <input
                                        className="w-full bg-surface-container-high border-none rounded-xl py-4 px-5 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-widest ml-1" htmlFor="confirm_password">Confirm</label>
                                <div className="relative group">
                                    <input
                                        className="w-full bg-surface-container-high border-none rounded-xl py-4 px-5 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                                        id="confirm_password"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={e => setConfirmPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full agent-gradient text-on-primary font-medium py-4 rounded-xl shadow-xl shadow-primary/10 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                Initialize Account
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>

                        <p className="text-center text-sm text-on-surface-variant pt-6">
                            Already have an account?
                            <Link className="text-primary font-semibold hover:underline underline-offset-4 ml-1 transition-all" to="/">Sign In</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
