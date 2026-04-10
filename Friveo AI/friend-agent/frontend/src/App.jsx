import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';

// Auth Pages
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';

// Onboarding Pages
import ChooseAgent from './pages/Onboarding/ChooseAgent';
import PersonalityQuiz from './pages/Onboarding/PersonalityQuiz';

// App Pages
import Conversations from './pages/App/Conversations';
import Chat from './pages/App/Chat';
import Journal from './pages/App/Journal';
import Analytics from './pages/App/Analytics';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public / Auth Routes */}
                <Route element={<AuthLayout />}>
                    <Route path="/" element={<Login />} />
                    <Route path="/signup" element={<SignUp />} />
                </Route>

                {/* Onboarding Routes */}
                <Route path="/onboarding/choose-agent" element={<ChooseAgent />} />
                <Route path="/onboarding/quiz" element={<PersonalityQuiz />} />

                {/* Protected App Routes */}
                <Route path="/app" element={<MainLayout />}>
                    <Route index element={<Conversations />} />
                    <Route path="chat/:sessionId" element={<Chat />} />
                    <Route path="journal" element={<Journal />} />
                    <Route path="analytics" element={<Analytics />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
