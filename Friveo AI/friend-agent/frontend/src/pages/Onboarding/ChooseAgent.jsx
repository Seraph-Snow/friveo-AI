import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ChooseAgent() {
    const navigate = useNavigate();

    return (
        <div className="bg-background text-on-surface font-body min-h-screen">
            {/* Header */}
            <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_1px_10px_rgba(0,105,92,0.03)] flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-semibold tracking-tighter text-teal-800">Serene Concierge</h1>
                </div>
                <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border-2 border-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-slate-400">person</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="min-h-screen pt-28 pb-32 px-6 max-w-7xl mx-auto">
                <section className="mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-4">Choose Your Companion</h2>
                    <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
                        Select the specialized AI agent that best aligns with your current journey. Your guide will adapt to your needs, tone, and goals.
                    </p>
                </section>

                {/* Agent Selection Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">

                    {/* The Wellness Coach */}
                    <div className="md:col-span-8 group relative overflow-hidden bg-surface-container-lowest rounded-[2rem] p-1 shadow-[0_12px_40px_rgba(0,107,95,0.06)] hover:translate-y-[-4px] transition-all duration-300">
                        <div className="flex flex-col md:flex-row h-full">
                            <div className="md:w-1/2 relative h-64 md:h-auto overflow-hidden rounded-l-[2rem] md:rounded-l-[2rem]">
                                <img
                                    className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop"
                                    alt="Yoga Studio"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-container-lowest hidden md:block"></div>
                            </div>
                            <div className="md:w-1/2 p-10 flex flex-col justify-center">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container text-[10px] font-bold uppercase tracking-widest mb-6 w-fit">
                                    Focus: Vitality
                                </div>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
                                    <h3 className="text-2xl font-bold tracking-tight text-on-surface">The Wellness Coach</h3>
                                </div>
                                <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                                    A dedicated partner for your physical and mental health. Specializing in fitness tracking, nutritional guidance, and mindful meditation practices.
                                </p>
                                <button
                                    onClick={() => {
                                        localStorage.setItem('selected_agent_role', 'wellness_coach');
                                        navigate('/onboarding/quiz');
                                    }}
                                    className="agent-gradient text-on-primary px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all duration-300 w-full md:w-fit"
                                >
                                    Select Wellness Coach
                                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* The Mentor */}
                    <div className="md:col-span-4 flex flex-col bg-surface-container-lowest rounded-[2rem] p-8 shadow-[0_12px_40px_rgba(0,107,95,0.06)] hover:translate-y-[-4px] transition-all duration-300 group">
                        <div className="mb-8 overflow-hidden rounded-3xl h-48 bg-surface-container">
                            <img
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
                                alt="Modern Office"
                            />
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                            <h3 className="text-xl font-bold tracking-tight">The Mentor</h3>
                        </div>
                        <p className="text-on-surface-variant leading-relaxed mb-8 flex-grow">
                            Focused on career growth and strategic thinking. Ideal for professional development, skill acquisition, and high-performance goal setting.
                        </p>
                        <button
                            onClick={() => {
                                localStorage.setItem('selected_agent_role', 'mentor');
                                navigate('/onboarding/quiz');
                            }}
                            className="w-full py-4 rounded-full border border-outline-variant/30 text-primary font-bold hover:bg-teal-50/50 transition-colors"
                        >
                            Explore Mentor
                        </button>
                    </div>

                    {/* Personalized Selection */}
                    <div className="md:col-span-12 bg-surface-container-low rounded-[2rem] p-10 flex flex-col md:flex-row items-center gap-10 mt-4">
                        <div className="flex-1">
                            <h4 className="text-2xl font-bold text-teal-900 mb-2">Not sure who to choose?</h4>
                            <p className="text-on-surface-variant">Answer a few brief questions and we'll recommend the ideal guide for your current life phase.</p>
                        </div>
                        <button
                            onClick={() => {
                                localStorage.setItem('selected_agent_role', 'friend');
                                navigate('/onboarding/quiz');
                            }}
                            className="bg-surface-container-highest text-on-surface px-10 py-5 rounded-full font-bold shadow-sm hover:bg-white transition-all flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined">quiz</span>
                            Take Quick Quiz
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
}
