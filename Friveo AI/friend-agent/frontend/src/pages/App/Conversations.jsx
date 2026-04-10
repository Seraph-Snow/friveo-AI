import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiCall } from '../../utils/api';

export default function Conversations() {
    const navigate = useNavigate();

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const data = await apiCall('/sessions');
                // The backend returns an object with a 'sessions' array
                setSessions(data.sessions || []);
            } catch (error) {
                console.error('Failed to fetch sessions:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSessions();
    }, []);

    const handleNewChat = () => {
        // Navigate to a new chat with a generated ID or the chat creation router
        navigate('/app/chat/new');
    };

    return (
        <div className="flex-1 bg-surface overflow-y-auto custom-scrollbar pb-24 md:pb-8">
            <div className="max-w-4xl mx-auto px-6 pt-8">

                {/* Header with New Chat Button */}
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-on-surface tracking-tight">Conversations</h2>
                        <p className="text-on-surface-variant/70 text-sm mt-1">Pick up where you left off with your agents.</p>
                    </div>
                    <button
                        onClick={handleNewChat}
                        className="agent-gradient text-on-primary px-6 py-3 rounded-full font-medium flex items-center gap-2 shadow-lg shadow-teal-900/10 active:scale-95 transition-all"
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>add</span>
                        New Chat
                    </button>
                </div>

                {/* Chat List */}
                <div className="grid grid-cols-1 gap-3">
                    {loading ? (
                        <div className="flex justify-center p-8 text-on-surface-variant">Loading conversations...</div>
                    ) : sessions.length === 0 ? (
                        <div className="flex justify-center p-8 text-on-surface-variant">No past conversations found. Start a new chat!</div>
                    ) : sessions.map((session) => (
                        <div
                            key={session.session_id}
                            onClick={() => navigate(`/app/chat/${session.session_id}`)}
                            className="group bg-surface-container-low hover:bg-surface-container-high p-5 rounded-3xl transition-all duration-300 flex items-center gap-4 cursor-pointer"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-on-surface truncate">Agent Session</h3>
                                    <span className="text-[11px] text-on-surface-variant/60 font-medium uppercase">
                                        {session.preview?.timestamp ? new Date(session.preview.timestamp).toLocaleDateString() : ''}
                                    </span>
                                </div>
                                <p className="text-secondary-dim font-medium text-sm mt-0.5">{session.summary || 'New Conversation'}</p>
                                <p className="text-on-surface-variant/80 text-sm mt-1 truncate">{session.preview?.agent_reply || session.preview?.user_message || 'Started a new session.'}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bento Style Insight Card */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-primary-container/30 p-8 rounded-[2rem] flex flex-col justify-between min-h-[240px]">
                        <div>
                            <span className="bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Weekly Recap</span>
                            <h4 className="text-2xl font-bold text-on-primary-container mt-4 leading-tight">You’ve stayed consistent with your wellness goals.</h4>
                        </div>
                        <p className="text-on-primary-container/70 text-sm">34 messages exchanged with Wellness Coach this week.</p>
                    </div>
                    <div className="relative overflow-hidden rounded-[2rem] min-h-[240px] group">
                        <img
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                            alt="Quiet space"
                        />
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                            <h4 className="text-xl font-bold text-white leading-tight">Quiet Mode Active</h4>
                            <p className="text-white/80 text-sm mt-2">Notifications are silenced until 2:00 PM to help you focus.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
