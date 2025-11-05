import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Sparkles, Heart, Briefcase, Users, Star, TrendingUp } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface OnboardingData {
  intent?: string;
  name?: string;
  birthDate?: string;
  birthTime?: string;
  birthLocation?: string;
}

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
}

const intents = [
  { id: "self-discovery", label: "Self-Discovery", icon: Sparkles, color: "from-purple-500 to-pink-500" },
  { id: "love", label: "Love & Relationships", icon: Heart, color: "from-pink-500 to-rose-500" },
  { id: "career", label: "Career Growth", icon: Briefcase, color: "from-blue-500 to-cyan-500" },
  { id: "compatibility", label: "Compatibility", icon: Users, color: "from-green-500 to-emerald-500" },
  { id: "guidance", label: "Life Guidance", icon: Star, color: "from-yellow-500 to-orange-500" },
  { id: "fortune", label: "Fortune & Luck", icon: TrendingUp, color: "from-indigo-500 to-purple-500" },
];

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    
    if (step === 1 && !data.name?.trim()) {
      newErrors.name = "Name is required";
    }
    if (step === 2 && !data.birthDate) {
      newErrors.birthDate = "Birth date is required";
    }
    if (step === 3 && !data.birthTime) {
      newErrors.birthTime = "Birth time is required";
    }
    if (step === 4 && !data.birthLocation?.trim()) {
      newErrors.birthLocation = "Birth location is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (validateStep()) {
      if (step === 4) {
        setIsLoading(true);
        try {
          // Save user data to Supabase
          const { data: userData, error } = await supabase
            .from('users')
            .insert([
              {
                name: data.name!,
                birth_date: data.birthDate!,
                birth_time: data.birthTime!,
                birth_location: data.birthLocation!,
                intent: data.intent,
                sun_sign: 'Aries', // Calculate based on birth date
                moon_sign: 'Cancer',
                rising_sign: 'Leo'
              }
            ])
            .select()
            .single();

          if (error) throw error;

          // Save to localStorage with user ID
          const completeData = { ...data, userId: userData.id };
          localStorage.setItem("astrology_user_data", JSON.stringify(completeData));
          
          onComplete(completeData);
        } catch (error) {
          console.error('Error saving user data:', error);
          setErrors({ submit: 'Failed to save your data. Please try again.' });
        } finally {
          setIsLoading(false);
        }
      } else {
        setStep(step + 1);
      }
    }
  };

  const handleBack = () => {
    setStep(Math.max(0, step - 1));
    setErrors({});
  };

  return (
    <div className="min-h-screen cosmic-gradient flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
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

      <div className="w-full max-w-2xl relative z-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="intent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <h1 className="text-5xl font-serif font-bold text-gradient mb-4">
                  Welcome to Your Cosmic Journey
                </h1>
                <p className="text-gray-300 text-lg">
                  What brings you to the stars today?
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {intents.map((intent) => (
                  <motion.div
                    key={intent.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card
                      className={`glass-card p-6 cursor-pointer transition-all ${
                        data.intent === intent.id ? "ring-2 ring-purple-500" : ""
                      }`}
                      onClick={() => {
                        setData({ ...data, intent: intent.id });
                        setTimeout(() => setStep(1), 300);
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full bg-gradient-to-br ${intent.color}`}>
                          <intent.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-lg font-medium text-white">
                          {intent.label}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="name"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card p-8">
                <h2 className="text-3xl font-serif font-bold text-gradient mb-2">
                  What's your name?
                </h2>
                <p className="text-gray-300 mb-6">
                  Let's personalize your cosmic experience
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-white">Full Name</Label>
                    <Input
                      id="name"
                      value={data.name || ""}
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                      className="mt-2 bg-white/10 border-white/20 text-white"
                      placeholder="Enter your name"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleBack} variant="outline" className="flex-1">
                      Back
                    </Button>
                    <Button onClick={handleNext} className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500">
                      Continue
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="birthdate"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card p-8">
                <h2 className="text-3xl font-serif font-bold text-gradient mb-2">
                  When were you born?
                </h2>
                <p className="text-gray-300 mb-6">
                  Your birth date reveals your sun sign
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="birthDate" className="text-white">Birth Date</Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={data.birthDate || ""}
                      onChange={(e) => setData({ ...data, birthDate: e.target.value })}
                      className="mt-2 bg-white/10 border-white/20 text-white"
                    />
                    {errors.birthDate && (
                      <p className="text-red-400 text-sm mt-1">{errors.birthDate}</p>
                    )}
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleBack} variant="outline" className="flex-1">
                      Back
                    </Button>
                    <Button onClick={handleNext} className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500">
                      Continue
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="birthtime"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card p-8">
                <h2 className="text-3xl font-serif font-bold text-gradient mb-2">
                  What time were you born?
                </h2>
                <p className="text-gray-300 mb-6">
                  This helps us calculate your rising sign
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="birthTime" className="text-white">Birth Time</Label>
                    <Input
                      id="birthTime"
                      type="time"
                      value={data.birthTime || ""}
                      onChange={(e) => setData({ ...data, birthTime: e.target.value })}
                      className="mt-2 bg-white/10 border-white/20 text-white"
                    />
                    {errors.birthTime && (
                      <p className="text-red-400 text-sm mt-1">{errors.birthTime}</p>
                    )}
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleBack} variant="outline" className="flex-1">
                      Back
                    </Button>
                    <Button onClick={handleNext} className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500">
                      Continue
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="location"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card p-8">
                <h2 className="text-3xl font-serif font-bold text-gradient mb-2">
                  Where were you born?
                </h2>
                <p className="text-gray-300 mb-6">
                  Location helps us create your accurate birth chart
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="birthLocation" className="text-white">Birth Location</Label>
                    <Input
                      id="birthLocation"
                      value={data.birthLocation || ""}
                      onChange={(e) => setData({ ...data, birthLocation: e.target.value })}
                      className="mt-2 bg-white/10 border-white/20 text-white"
                      placeholder="City, Country"
                      disabled={isLoading}
                    />
                    {errors.birthLocation && (
                      <p className="text-red-400 text-sm mt-1">{errors.birthLocation}</p>
                    )}
                    {errors.submit && (
                      <p className="text-red-400 text-sm mt-1">{errors.submit}</p>
                    )}
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleBack} variant="outline" className="flex-1" disabled={isLoading}>
                      Back
                    </Button>
                    <Button 
                      onClick={handleNext} 
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500"
                      disabled={isLoading}
                    >
                      {isLoading ? "Saving..." : "Complete"}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress indicator */}
        {step > 0 && (
          <div className="mt-6 flex justify-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-2 w-12 rounded-full transition-all ${
                  s <= step ? "bg-gradient-to-r from-purple-500 to-pink-500" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}