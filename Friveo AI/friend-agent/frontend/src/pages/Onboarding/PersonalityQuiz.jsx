import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiCall } from '../../utils/api';

export default function PersonalityQuiz() {
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const data = await apiCall('/personality/questions');
                setQuestions(data.questions || []);
            } catch (err) {
                console.error("Failed to load questions", err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
    }, []);

    const scores = [
        { label: 'Strongly Disagree', val: 1 },
        { label: 'Disagree', val: 2 },
        { label: 'Neutral', val: 3 },
        { label: 'Agree', val: 4 },
        { label: 'Strongly Agree', val: 5 }
    ];

    return (
        <div className="bg-background text-on-background min-h-screen flex flex-col">
            <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_1px_10px_rgba(0,105,92,0.03)] flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-semibold tracking-tighter text-teal-800">Serene Concierge</h1>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-500">Step {currentStep + 1} of {questions.length || 10}</span>
                </div>
            </header>

            <main className="flex-grow pt-28 pb-32 px-6 flex flex-col items-center max-w-3xl mx-auto w-full">
                {loading ? (
                    <div className="p-8">Loading Assessment...</div>
                ) : (
                    <>
                        <div className="w-full mb-12">
                            <div className="flex justify-between items-end mb-3">
                                <span className="text-sm font-label tracking-widest uppercase text-on-surface-variant/70">Progress</span>
                                <span className="text-sm font-bold text-primary">{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                                <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}></div>
                            </div>
                        </div>

                        <section className="w-full flex flex-col items-center space-y-16 py-8">
                            <div className="text-center space-y-6">
                                <span className="px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold tracking-widest uppercase">
                                    {questions[currentStep]?.dimension || 'Discover Yourself'}
                                </span>
                                <h2 className="text-3xl md:text-4xl font-headline font-semibold text-on-surface tracking-tight leading-tight max-w-xl">
                                    {questions[currentStep]?.text || 'Loading statement...'}
                                </h2>
                            </div>

                            <div className="w-full max-w-2xl px-4">
                                <div className="flex justify-between items-center relative py-12">
                                    <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant/20 -translate-y-1/2 -z-10"></div>

                                    {scores.map((score, index) => {
                                        const currentQuestionId = questions[currentStep]?.id;
                                        const isSelected = answers[currentQuestionId] === score.val;
                                        return (
                                            <div
                                                key={score.val}
                                                onClick={() => setAnswers(prev => ({ ...prev, [currentQuestionId]: score.val }))}
                                                className="flex flex-col items-center gap-4 group cursor-pointer"
                                            >
                                                <div className={`
                                                ${index === 2 ? 'w-8 h-8' : (index === 0 || index === 4) ? 'w-12 h-12' : 'w-10 h-10'}
                                                rounded-full border-2 flex items-center justify-center transition-all group-active:scale-95
                                                ${isSelected
                                                        ? 'border-primary bg-primary-container/20'
                                                        : 'border-outline-variant/30 bg-surface-container-lowest hover:border-primary hover:bg-primary-container'
                                                    }
                                            `}>
                                                    <div className={`
                                                    ${index === 2 ? 'w-1.5 h-1.5' : (index === 0 || index === 4) ? 'w-3 h-3' : 'w-2 h-2'}
                                                    rounded-full transition-colors
                                                    ${isSelected ? 'bg-primary' : 'bg-outline-variant/40 group-hover:bg-primary'}
                                                `}></div>
                                                </div>
                                                <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-tighter text-center max-w-[60px] ${isSelected ? 'text-primary' : 'text-on-surface-variant opacity-60 group-hover:opacity-100'}`}>
                                                    {score.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8 pt-12">
                                <button
                                    onClick={() => {
                                        if (currentStep > 0) setCurrentStep(prev => prev - 1);
                                        else navigate('/onboarding/choose-agent');
                                    }}
                                    className="w-full md:w-auto px-10 py-4 rounded-full border border-outline-variant/20 text-on-surface-variant font-medium text-sm flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors active:scale-95"
                                >
                                    <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                                    Previous
                                </button>
                                <button
                                    onClick={async () => {
                                        if (currentStep < questions.length - 1) {
                                            setCurrentStep(prev => prev + 1);
                                        } else {
                                            // Submit
                                            setSubmitting(true);
                                            const agentRole = localStorage.getItem('selected_agent_role') || 'friend';
                                            try {
                                                await apiCall('/personality/assess/quiz', 'POST', {
                                                    agent_role: agentRole,
                                                    answers: answers
                                                });
                                                navigate('/app');
                                            } catch (err) {
                                                console.error("Failed to submit assessment", err);
                                            } finally {
                                                setSubmitting(false);
                                            }
                                        }
                                    }}
                                    disabled={!answers[questions[currentStep]?.id] || submitting}
                                    className={`w-full md:w-auto px-12 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 ${answers[questions[currentStep]?.id]
                                        ? 'agent-gradient text-on-primary shadow-lg shadow-teal-900/10 hover:scale-[1.02]'
                                        : 'bg-surface-container text-on-surface-variant opacity-50 cursor-not-allowed'
                                        }`}
                                >
                                    {submitting ? 'Analyzing...' : (currentStep === questions.length - 1 ? 'Complete' : 'Continue')}
                                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                </button>
                            </div>
                        </section>
                    </>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-24">
                    <div className="bg-surface-container-low p-8 rounded-3xl space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                            <span className="material-symbols-outlined">psychology</span>
                        </div>
                        <h3 className="text-lg font-semibold text-on-surface">Scientific Foundation</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">Based on the widely validated Big Five Factor Model (OCEAN).</p>
                    </div>
                    <div className="bg-surface-container-low p-8 rounded-3xl space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                            <span className="material-symbols-outlined">lock</span>
                        </div>
                        <h3 className="text-lg font-semibold text-on-surface">Privacy Guaranteed</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">Your data is encrypted and used only to personalize your experience.</p>
                    </div>
                    <div className="bg-surface-container-low p-8 rounded-3xl space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                            <span className="material-symbols-outlined">verified</span>
                        </div>
                        <h3 className="text-lg font-semibold text-on-surface">Expert Results</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">Receive a detailed breakdown of your unique personality traits.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
