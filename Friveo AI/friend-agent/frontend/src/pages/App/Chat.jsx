import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiCall } from '../../utils/api';

export default function Chat() {
    const navigate = useNavigate();
    const { sessionId } = useParams();
    const [inputText, setInputText] = useState('');
    const [messages, setMessages] = useState([]);
    const [isThinking, setIsThinking] = useState(false);

    // Auto-scroll ref
    const messagesEndRef = useRef(null);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isThinking]);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!sessionId || sessionId === 'new') return;
            try {
                const data = await apiCall(`/sessions/${sessionId}`);
                if (data.turns && data.turns.length > 0) {
                    const loadedMessages = [];
                    data.turns.forEach((turn, idx) => {
                        loadedMessages.push({
                            id: `user-${idx}`,
                            sender: 'user',
                            text: turn.user_message,
                            time: new Date(turn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        });
                        loadedMessages.push({
                            id: `agent-${idx}`,
                            sender: 'agent',
                            text: turn.agent_reply,
                            time: new Date(turn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        });
                    });
                    setMessages(loadedMessages);
                }
            } catch (error) {
                console.error("Failed to fetch session history:", error);
            }
        };
        fetchHistory();
    }, [sessionId]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputText.trim() || isThinking) return;

        const userMsg = inputText.trim();
        setInputText('');

        // Optimistically add user message
        const userMsgObj = {
            id: Date.now(),
            sender: 'user',
            text: userMsg,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsgObj]);
        setIsThinking(true);

        try {
            // Send payload - API will reuse sessionId if provided, or generate new if 'new'/'undefined'
            const payload = { content: userMsg };
            if (sessionId && sessionId !== 'new') {
                payload.session_id = sessionId;
            }

            const response = await apiCall('/chat', 'POST', payload);

            // If this was a new chat, update URL so subsequent replies happen in the same session
            if (sessionId === 'new' && response.session_id) {
                navigate(`/app/chat/${response.session_id}`, { replace: true });
            }

            setMessages(prev => [...prev, {
                id: response.message_id || Date.now() + 1,
                sender: 'agent',
                text: response.content,
                time: new Date(response.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => [...prev, {
                id: Date.now() + 2,
                sender: 'agent',
                text: "I encountered an error trying to respond. Please try again.",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        } finally {
            setIsThinking(false);
        }
    };

    return (
        <div className="flex-1 flex flex-col relative h-full">
            {/* Chat Scroll Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 custom-scrollbar">
                {/* Date Divider */}
                <div className="flex justify-center">
                    <span className="px-4 py-1 bg-surface-container-high text-[10px] font-bold text-on-surface-variant rounded-full uppercase tracking-widest">Today</span>
                </div>

                {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'flex-col items-end gap-1.5 max-w-3xl ml-auto' : 'items-end gap-3 max-w-3xl'}`}>

                        {msg.sender === 'agent' && (
                            <div className="w-8 h-8 rounded-lg agent-gradient flex-shrink-0 flex items-center justify-center shadow-sm">
                                <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 0" }}>smart_toy</span>
                            </div>
                        )}

                        <div className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'gap-3'}`}>
                            <div className={`px-5 py-4 rounded-xl shadow-sm text-lg leading-relaxed ${msg.sender === 'user'
                                ? 'bg-secondary-container text-on-secondary-container rounded-tr-none'
                                : 'agent-gradient text-on-primary rounded-tl-none'
                                }`}>
                                {msg.text}
                            </div>

                            {msg.image && (
                                <div className="w-full max-w-sm h-48 rounded-2xl overflow-hidden shadow-lg shadow-teal-900/10">
                                    <img src={msg.image} className="w-full h-full object-cover" alt="Attachment" />
                                </div>
                            )}

                            <span className={`text-[10px] font-medium text-on-surface-variant opacity-70 ${msg.sender === 'user' ? 'mr-1' : 'ml-1'}`}>
                                {msg.time}
                            </span>
                        </div>

                    </div>
                ))}

                {isThinking && (
                    <div className="flex items-end gap-3 max-w-3xl">
                        <div className="w-8 h-8 rounded-lg agent-gradient flex-shrink-0 flex items-center justify-center shadow-sm">
                            <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 0" }}>smart_toy</span>
                        </div>
                        <div className="px-5 py-4 rounded-xl shadow-sm text-lg leading-relaxed agent-gradient text-on-primary rounded-tl-none animate-pulse">
                            Thinking...
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Message Input Area */}
            <div className="p-4 md:p-8 bg-surface-bright/40 backdrop-blur-sm">
                <form onSubmit={handleSend} className="max-w-4xl mx-auto flex items-center gap-3">
                    <button type="button" className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-teal-600 transition-colors">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>add_circle</span>
                    </button>
                    <div className="flex-1 relative flex items-center">
                        <input
                            value={inputText}
                            onChange={e => setInputText(e.target.value)}
                            className="w-full bg-surface-container-highest border-none rounded-full px-8 py-4 text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-shadow"
                            placeholder="Type a message..."
                            type="text"
                        />
                        <button type="submit" className="absolute right-3 w-10 h-10 agent-gradient rounded-full flex items-center justify-center text-white active:scale-90 transition-all duration-200 shadow-md">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>send</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
