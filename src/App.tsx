import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import OnboardingFlow from "./components/OnboardingFlow";
import BirthChart from "./components/BirthChart";
import DailyHoroscope from "./components/DailyHoroscope";
import AIChat from "./components/AIChat";
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthForm from './components/AuthForm';
import ProfileEditor from './components/ProfileEditor';
import ExportData from './components/ExportData';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/onboarding" element={<OnboardingFlow onComplete={() => {}} />} />
      <Route path="/birth-chart" element={<BirthChart userId={user.id} />} />
      <Route path="/horoscope" element={<DailyHoroscope userId={user.id} />} />
      <Route path="/chat" element={<AIChat isOpen={true} onClose={() => {}} userId={user.id} />} />
      <Route path="/profile" element={<ProfileEditor />} />
      <Route path="/export" element={<ExportData userId={user.id} />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;