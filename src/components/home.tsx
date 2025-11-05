import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, User, Settings, Heart } from "lucide-react";
import OnboardingFlow from "./OnboardingFlow";
import DailyHoroscope from "./DailyHoroscope";
import BirthChart from "./BirthChart";
import AIChat from "./AIChat";
import { supabase } from "@/lib/supabase";

interface UserData {
  intent?: string;
  name?: string;
  birthDate?: string;
  birthTime?: string;
  birthLocation?: string;
  userId?: string;
}

export default function Home() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUserData();
  }, []);

  const checkUserData = async () => {
    try {
      // Check localStorage first
      const stored = localStorage.getItem("astrology_user_data");
      if (stored) {
        const data = JSON.parse(stored);
        setUserData(data);
        setIsOnboarded(true);
        
        // Verify with Supabase if userId exists
        if (data.userId) {
          const { data: dbUser } = await supabase
            .from('users')
            .select('*')
            .eq('id', data.userId)
            .single();
          
          if (dbUser) {
            setUserData({
              ...data,
              name: dbUser.name,
              birthDate: dbUser.birth_date,
              birthTime: dbUser.birth_time,
              birthLocation: dbUser.birth_location,
              intent: dbUser.intent || data.intent
            });
          }
        }
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnboardingComplete = (data: UserData) => {
    setUserData(data);
    setIsOnboarded(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen cosmic-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Loading your cosmic journey...</p>
        </div>
      </div>
    );
  }

  if (!isOnboarded) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen cosmic-gradient relative overflow-hidden">
      {/* Animated background stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-serif font-bold text-gradient">
                Cosmic Journey
              </h1>
              <p className="text-sm text-gray-400">
                Welcome back, {userData?.name || "Seeker"}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-white/10"
              >
                <Heart className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-white/10"
              >
                <User className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-white/10"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {/* Daily Horoscope */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <DailyHoroscope userId={userData?.userId} />
          </motion.div>

          {/* Birth Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <BirthChart userId={userData?.userId} />
          </motion.div>

          {/* Quick insights cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="glass-card p-6 border-white/10 hover:border-purple-500/50 transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Love Compatibility</h3>
              <p className="text-sm text-gray-400">
                Discover your cosmic connections and relationship insights
              </p>
            </div>

            <div className="glass-card p-6 border-white/10 hover:border-blue-500/50 transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <User className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Personality Insights</h3>
              <p className="text-sm text-gray-400">
                Explore your unique traits and hidden potentials
              </p>
            </div>

            <div className="glass-card p-6 border-white/10 hover:border-yellow-500/50 transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Life Guidance</h3>
              <p className="text-sm text-gray-400">
                Get personalized advice for your life journey
              </p>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Floating chat button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <Button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg shadow-purple-500/50"
          size="icon"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* AI Chat */}
      <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} userId={userData?.userId} />
    </div>
  );
}