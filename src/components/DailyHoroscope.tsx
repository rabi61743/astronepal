import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sun, Moon, ArrowUp } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface DailyHoroscopeProps {
  sunSign?: string;
  moonSign?: string;
  risingSign?: string;
  userId?: string;
}

const horoscopeData = {
  daily: {
    sun: "Today brings powerful opportunities for self-expression. The cosmic energy supports your creative endeavors and personal growth. Trust your intuition as you navigate important decisions.",
    moon: "Your emotional landscape is particularly vibrant today. Pay attention to your feelings and honor your need for both connection and solitude. A meaningful conversation may bring clarity.",
    rising: "Your outward energy is magnetic today. Others are drawn to your authentic presence. This is an excellent time to make important first impressions or start new ventures.",
  },
  weekly: {
    sun: "This week emphasizes transformation and renewal. You're entering a powerful phase of personal evolution. Embrace changes that align with your authentic self.",
    moon: "Emotional depth and intuitive insights characterize this week. Your sensitivity is heightened, allowing you to connect more deeply with others and yourself.",
    rising: "Your public image and how others perceive you takes center stage this week. It's an ideal time to showcase your talents and step into leadership roles.",
  },
  monthly: {
    sun: "This month marks a significant chapter in your personal journey. Major themes include self-discovery, creative expression, and stepping into your power.",
    moon: "Your emotional world undergoes beautiful transformation this month. Expect deeper connections, healing of old wounds, and increased emotional intelligence.",
    rising: "Your presence in the world evolves this month. New opportunities for growth and recognition emerge. Stay authentic as you navigate these changes.",
  },
};

export default function DailyHoroscope({ 
  sunSign = "Aries", 
  moonSign = "Cancer", 
  risingSign = "Leo",
  userId
}: DailyHoroscopeProps) {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("daily");
  const [activeSign, setActiveSign] = useState<"sun" | "moon" | "rising">("sun");
  const [horoscopes, setHoroscopes] = useState(horoscopeData);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      loadHoroscopes();
    }
  }, [userId, period]);

  const loadHoroscopes = async () => {
    if (!userId) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('horoscopes')
        .select('*')
        .eq('user_id', userId)
        .eq('period', period)
        .eq('date', new Date().toISOString().split('T')[0]);

      if (data && data.length > 0) {
        const loadedHoroscopes = { ...horoscopeData };
        data.forEach((h: any) => {
          if (loadedHoroscopes[period as keyof typeof horoscopeData]) {
            loadedHoroscopes[period as keyof typeof horoscopeData][h.sign_type as 'sun' | 'moon' | 'rising'] = h.content;
          }
        });
        setHoroscopes(loadedHoroscopes);
      }
    } catch (error) {
      console.error('Error loading horoscopes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="glass-card p-6 border-white/10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-serif font-bold text-gradient">
          Your Horoscope
        </h2>
        <Tabs value={period} onValueChange={(v) => setPeriod(v as any)} className="w-auto">
          <TabsList className="bg-white/5">
            <TabsTrigger value="daily" className="data-[state=active]:bg-purple-500/50">
              Daily
            </TabsTrigger>
            <TabsTrigger value="weekly" className="data-[state=active]:bg-purple-500/50">
              Weekly
            </TabsTrigger>
            <TabsTrigger value="monthly" className="data-[state=active]:bg-purple-500/50">
              Monthly
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex gap-3 mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveSign("sun")}
          className={`flex-1 p-4 rounded-lg transition-all ${
            activeSign === "sun"
              ? "bg-gradient-to-br from-orange-500 to-yellow-500"
              : "bg-white/5 hover:bg-white/10"
          }`}
        >
          <Sun className="w-6 h-6 mx-auto mb-2" />
          <div className="text-sm font-medium">Sun</div>
          <div className="text-xs opacity-80">{sunSign}</div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveSign("moon")}
          className={`flex-1 p-4 rounded-lg transition-all ${
            activeSign === "moon"
              ? "bg-gradient-to-br from-blue-500 to-purple-500"
              : "bg-white/5 hover:bg-white/10"
          }`}
        >
          <Moon className="w-6 h-6 mx-auto mb-2" />
          <div className="text-sm font-medium">Moon</div>
          <div className="text-xs opacity-80">{moonSign}</div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveSign("rising")}
          className={`flex-1 p-4 rounded-lg transition-all ${
            activeSign === "rising"
              ? "bg-gradient-to-br from-pink-500 to-rose-500"
              : "bg-white/5 hover:bg-white/10"
          }`}
        >
          <ArrowUp className="w-6 h-6 mx-auto mb-2" />
          <div className="text-sm font-medium">Rising</div>
          <div className="text-xs opacity-80">{risingSign}</div>
        </motion.button>
      </div>

      <motion.div
        key={`${period}-${activeSign}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white/5 rounded-lg p-6"
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <p className="text-gray-200 leading-relaxed">
            {horoscopes[period][activeSign]}
          </p>
        )}
      </motion.div>

      <div className="mt-6 flex items-center justify-between text-sm text-gray-400">
        <span>Updated today at 12:00 AM</span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Live
        </span>
      </div>
    </Card>
  );
}