import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

export default function MainLayout() {
    const location = useLocation();

    const navItems = [
        { name: 'All Chats', icon: 'chat', path: '/app' },
        { name: 'Journal', icon: 'book', path: '/app/journal' },
        { name: 'Analytics', icon: 'insights', path: '/app/analytics' },
    ];

    return (
        <div className="bg-background text-on-surface antialiased overflow-hidden h-screen flex flex-col">
            {/* TopAppBar */}
            <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,107,95,0.06)] flex items-center justify-between px-6 h-16">
                <div className="flex items-center gap-4">
                    <button className="text-teal-700 hover:bg-slate-100/50 transition-colors duration-300 p-2 rounded-full active:scale-95">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>menu</span>
                    </button>
                    <h1 className="text-xl font-semibold tracking-tight text-teal-800 font-sans">Serene Concierge</h1>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs font-medium text-teal-700">User Profile</p>
                        <Link to="/" className="text-[10px] text-slate-500 hover:text-red-500 uppercase tracking-widest cursor-pointer">
                            Logout
                        </Link>
                    </div>
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container bg-slate-200 flex items-center justify-center">
                        <span className="material-symbols-outlined text-slate-400">person</span>
                    </div>
                </div>
            </header>

            {/* Main Layout Container */}
            <main className="flex-1 flex pt-16 h-full overflow-hidden">
                {/* NavigationDrawer (Sidebar) - Desktop Only */}
                <aside className="hidden md:flex flex-col h-full w-80 bg-slate-50 border-r-0 pt-4 pb-4 px-2 space-y-1">
                    <div className="px-4 py-4 flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl agent-gradient flex items-center justify-center text-white shadow-lg shadow-teal-900/10">
                            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 0" }}>smart_toy</span>
                        </div>
                        <div>
                            <p className="text-teal-800 font-bold text-sm">Your Concierge</p>
                            <p className="text-[10px] text-slate-500 font-medium">Friend • Online</p>
                        </div>
                    </div>
                    <nav className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-all duration-300 font-medium ${isActive
                                            ? 'bg-teal-50 text-teal-700'
                                            : 'text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>{item.icon}</span>
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                {/* Dynamic Canvas Area (Chat, Journal, Analytics, etc.) */}
                <div className="flex-1 flex flex-col bg-surface relative overflow-hidden">
                    <Outlet />
                </div>
            </main>

            {/* BottomNavBar (Mobile Only) */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-6 py-3 pb-safe bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.03)] rounded-t-3xl">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex flex-col items-center justify-center p-3 transition-all duration-200 ${isActive ? 'bg-teal-100 text-teal-800 rounded-2xl active:scale-90' : 'text-slate-400 hover:text-teal-600'
                                }`}
                        >
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                                {item.icon}
                            </span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
