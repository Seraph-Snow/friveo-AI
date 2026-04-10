import React, { useState, useEffect } from 'react';
import { apiCall } from '../../utils/api';

export default function Journal() {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJournals = async () => {
            try {
                const data = await apiCall('/journal');
                if (data && data.entries) {
                    const formattedEntries = data.entries.map((entry, idx) => {
                        const dateObj = new Date(entry.journal_date || entry.created_at);
                        const isToday = new Date().toDateString() === dateObj.toDateString();
                        return {
                            id: entry.id || idx,
                            tag: isToday ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'long' }),
                            date: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                            title: entry.title || 'Daily Observation',
                            body: entry.content || 'I noticed thoughtful patterns today.',
                            isHero: idx === 0,
                        };
                    });
                    setEntries(formattedEntries);
                }
            } catch (error) {
                console.error("Failed to fetch journals:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchJournals();
    }, []);

    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar pt-10 pb-32 px-6">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">Journals</h2>
                    <p className="text-on-surface-variant/70 text-lg">Daily observations from your companion.</p>
                </header>

                {loading ? (
                    <div className="flex justify-center p-8 text-on-surface-variant">Uncovering observations...</div>
                ) : entries.length === 0 ? (
                    <div className="flex justify-center p-8 text-on-surface-variant">No journal entries yet. Speak with your guide to build insights.</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {entries.map((entry) => {
                            if (entry.isHero) {
                                return (
                                    <article key={entry.id} className="relative overflow-hidden bg-surface-container-low p-1 rounded-[2rem] shadow-[0_12px_40px_rgba(0,107,95,0.04)] group lg:row-span-2">
                                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
                                        <div className="relative p-7 flex flex-col h-full gap-6">
                                            <div className="flex justify-between items-start">
                                                <div className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">{entry.tag}</div>
                                                <span className="text-on-surface-variant text-sm font-medium">{entry.date}</span>
                                            </div>
                                            <div className="space-y-4">
                                                <h3 className="text-2xl font-bold text-on-surface leading-tight">{entry.title}</h3>
                                                <p className="text-on-surface-variant leading-relaxed">{entry.body}</p>
                                            </div>
                                        </div>
                                    </article>
                                );
                            }

                            return (
                                <article key={entry.id} className="bg-surface-container-lowest p-8 rounded-[2rem] flex flex-col gap-6 border border-outline-variant/15 hover:bg-surface-container-low transition-colors duration-300 group">
                                    <div className="flex justify-between items-start">
                                        <div className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">{entry.tag}</div>
                                        <span className="text-on-surface-variant text-sm font-medium">{entry.date}</span>
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-xl font-bold text-on-surface leading-tight">{entry.title}</h3>
                                        <p className="text-on-surface-variant leading-relaxed line-clamp-4">{entry.body}</p>
                                    </div>
                                    <div className="mt-auto pt-4 flex items-center gap-2 text-primary font-semibold text-sm cursor-pointer">
                                        <span>View reflection</span>
                                        <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
