import React, { useState, useEffect } from 'react';
import { apiCall } from '../../utils/api';

export default function Analytics() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const data = await apiCall('/analytics/me');
                setAnalytics(data);
            } catch (error) {
                console.error("Failed to fetch analytics:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) {
        return <div className="flex-1 flex items-center justify-center text-on-surface-variant">Gathering insights...</div>;
    }

    const snapshotCount = analytics?.snapshot_count || 0;
    const goalsInferred = analytics?.goals?.goals?.length || 0;

    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar pt-10 pb-24 px-4 md:px-12 max-w-7xl mx-auto w-full">
            {/* Dashboard Header */}
            <header className="mb-10">
                <h2 className="text-3xl font-light text-on-surface mb-2">Wellbeing Insights</h2>
                <p className="text-on-surface-variant font-body">Reflecting on your journey based on {snapshotCount} moments.</p>
            </header>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                {/* Emotional Trends (Main Card) */}
                <section className="md:col-span-8 bg-surface-container-low rounded-3xl p-8 shadow-sm">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h3 className="text-lg font-medium text-on-surface mb-1">Emotional Resonance</h3>
                            <p className="text-sm text-on-surface-variant">Daily mood fluctuations based on our conversations.</p>
                        </div>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-surface-container-highest text-[10px] rounded-full uppercase tracking-tighter font-semibold">Weekly View</span>
                        </div>
                    </div>

                    {/* Simple Vector Chart Placeholder */}
                    <div className="h-64 flex items-end justify-between gap-2 px-2">
                        {[
                            { day: 'Mon', h: '40%', fill: 'bg-primary/10' },
                            { day: 'Tue', h: '65%', fill: 'bg-primary/20' },
                            { day: 'Wed', h: '50%', fill: 'bg-primary/40' },
                            { day: 'Thu', h: '90%', fill: 'agent-gradient shadow-lg', weight: 'font-bold' },
                            { day: 'Fri', h: '75%', fill: 'bg-primary/30' },
                            { day: 'Sat', h: '45%', fill: 'bg-primary/20' },
                            { day: 'Sun', h: '35%', fill: 'bg-primary/15' }
                        ].map((d, i) => (
                            <div key={i} className="w-full flex flex-col items-center gap-3 h-full justify-end">
                                <div className={`w-full ${d.fill} rounded-t-xl`} style={{ height: d.h }}></div>
                                <span className={`text-[10px] text-on-surface-variant ${d.weight || 'font-medium'}`}>{d.day}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Quick Insight Card */}
                <section className="md:col-span-4 agent-gradient text-on-primary rounded-3xl p-8 flex flex-col justify-between">
                    <div>
                        <span className="material-symbols-outlined text-4xl mb-6 opacity-80" style={{ fontVariationSettings: "'FILL' 0" }}>auto_awesome</span>
                        <h3 className="text-2xl font-light leading-tight mb-4">You seem to find clarity during evening walks.</h3>
                        <p className="text-on-primary/70 text-sm leading-relaxed">The tone of your messages shifts to 'Contemplative' between 7 PM and 9 PM.</p>
                    </div>
                    <button className="mt-8 py-3 px-6 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium backdrop-blur-md border border-white/10 transition-all">
                        Explore Habit
                    </button>
                </section>

                {/* Activity Summary */}
                <section className="md:col-span-5 bg-surface-container-low rounded-3xl p-8">
                    <h3 className="text-lg font-medium text-on-surface mb-6">Interaction Density</h3>
                    <div className="space-y-4">
                        <div className="bg-surface-container-lowest p-4 rounded-2xl flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center">
                                    <span className="material-symbols-outlined text-on-tertiary-container" style={{ fontVariationSettings: "'FILL' 0" }}>forum</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold">Mood Snapshots</p>
                                    <p className="text-xs text-on-surface-variant">{snapshotCount} captures</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-surface-container-lowest p-4 rounded-2xl flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                                    <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 0" }}>task_alt</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold">Goals Inferred</p>
                                    <p className="text-xs text-on-surface-variant">{goalsInferred} active priorities</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Inferred Goals Bento Item */}
                <section className="md:col-span-7 bg-surface-container-low rounded-3xl overflow-hidden relative group">
                    <img
                        className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform duration-700 group-hover:scale-105"
                        src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop"
                        alt="Workspace"
                    />
                    <div className="relative p-8 h-full flex flex-col justify-between">
                        <div>
                            <h3 className="text-lg font-medium text-on-surface mb-2">Focus Architecture</h3>
                            <p className="text-sm text-on-surface-variant max-w-md">Our recent chats suggest these priorities for the coming week.</p>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-8">
                            {analytics?.goals?.goals?.map((goal, idx) => (
                                <span key={idx} className="px-4 py-2 bg-white/80 backdrop-blur-md rounded-full text-xs font-medium border border-teal-500/10 shadow-sm">
                                    {goal.title || goal}
                                </span>
                            )) || <span className="text-sm text-on-surface-variant">No goals inferred yet...</span>}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
