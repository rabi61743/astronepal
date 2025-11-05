import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Planet {
  name: string;
  symbol: string;
  angle: number;
  sign: string;
  house: number;
  description: string;
  color: string;
}

const defaultPlanets: Planet[] = [
  { name: "Sun", symbol: "☉", angle: 45, sign: "Aries", house: 1, color: "#f59e0b", description: "Your core identity, ego, and life force. Represents your conscious mind and willpower." },
  { name: "Moon", symbol: "☽", angle: 120, sign: "Cancer", house: 4, color: "#60a5fa", description: "Your emotions, instincts, and subconscious. Governs your emotional responses and needs." },
  { name: "Mercury", symbol: "☿", angle: 60, sign: "Gemini", house: 3, color: "#a78bfa", description: "Communication, intellect, and reasoning. How you think, learn, and express ideas." },
  { name: "Venus", symbol: "♀", angle: 90, sign: "Taurus", house: 2, color: "#ec4899", description: "Love, beauty, and values. Your approach to relationships and what you find attractive." },
  { name: "Mars", symbol: "♂", angle: 180, sign: "Scorpio", house: 8, color: "#ef4444", description: "Action, desire, and aggression. Your drive, passion, and how you assert yourself." },
  { name: "Jupiter", symbol: "♃", angle: 240, sign: "Sagittarius", house: 9, color: "#8b5cf6", description: "Growth, expansion, and wisdom. Your beliefs, optimism, and opportunities for growth." },
  { name: "Saturn", symbol: "♄", angle: 300, sign: "Capricorn", house: 10, color: "#6366f1", description: "Structure, discipline, and responsibility. Life lessons, limitations, and long-term goals." },
];

const zodiacSigns = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

interface BirthChartProps {
  userId?: string;
}

export default function BirthChart({ userId }: BirthChartProps) {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [planets, setPlanets] = useState<Planet[]>(defaultPlanets);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      loadBirthChart();
    }
  }, [userId]);

  const loadBirthChart = async () => {
    if (!userId) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('birth_chart_data')
        .select('*')
        .eq('user_id', userId);

      if (data && data.length > 0) {
        const loadedPlanets = data.map((p: any) => ({
          name: p.planet_name,
          symbol: p.planet_symbol,
          angle: Number(p.angle),
          sign: p.sign,
          house: p.house,
          description: p.description || '',
          color: p.color || '#ffffff'
        }));
        setPlanets(loadedPlanets);
      } else {
        // Save default planets to database
        const planetsToInsert = defaultPlanets.map(p => ({
          user_id: userId,
          planet_name: p.name,
          planet_symbol: p.symbol,
          angle: p.angle,
          sign: p.sign,
          house: p.house,
          description: p.description,
          color: p.color
        }));
        
        await supabase.from('birth_chart_data').insert(planetsToInsert);
      }
    } catch (error) {
      console.error('Error loading birth chart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const centerX = 200;
  const centerY = 200;
  const radius = 140;

  const getPlanetPosition = (angle: number) => {
    const radian = (angle - 90) * (Math.PI / 180);
    return {
      x: centerX + radius * Math.cos(radian),
      y: centerY + radius * Math.sin(radian),
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6 py-8">
        <Card className="glass-card p-6 border-white/10" data-birth-chart>
          <h2 className="text-2xl font-serif font-bold text-gradient mb-6">
            Your Birth Chart
          </h2>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="relative">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-auto"
                style={{ maxWidth: "500px", margin: "0 auto" }}
              >
                {/* Outer circle - zodiac wheel */}
                <circle
                  cx={centerX}
                  cy={centerY}
                  r={radius + 40}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                
                {/* Zodiac divisions */}
                {zodiacSigns.map((sign, i) => {
                  const angle = (i * 30) - 90;
                  const radian = angle * (Math.PI / 180);
                  const x1 = centerX + (radius + 30) * Math.cos(radian);
                  const y1 = centerY + (radius + 30) * Math.sin(radian);
                  const x2 = centerX + (radius + 50) * Math.cos(radian);
                  const y2 = centerY + (radius + 50) * Math.sin(radian);
                  
                  const textAngle = angle + 15;
                  const textRadian = textAngle * (Math.PI / 180);
                  const textX = centerX + (radius + 60) * Math.cos(textRadian);
                  const textY = centerY + (radius + 60) * Math.sin(textRadian);
                  
                  return (
                    <g key={sign}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="1"
                      />
                      <text
                        x={textX}
                        y={textY}
                        fill="rgba(255,255,255,0.5)"
                        fontSize="10"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {sign.slice(0, 3)}
                      </text>
                    </g>
                  );
                })}

                {/* Inner circle */}
                <circle
                  cx={centerX}
                  cy={centerY}
                  r={radius}
                  fill="rgba(0,0,0,0.3)"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                />

                {/* House divisions */}
                {[...Array(12)].map((_, i) => {
                  const angle = (i * 30) - 90;
                  const radian = angle * (Math.PI / 180);
                  const x = centerX + radius * Math.cos(radian);
                  const y = centerY + radius * Math.sin(radian);
                  
                  return (
                    <line
                      key={i}
                      x1={centerX}
                      y1={centerY}
                      x2={x}
                      y2={y}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Planets */}
                {planets.map((planet) => {
                  const pos = getPlanetPosition(planet.angle);
                  const isHovered = hoveredPlanet === planet.name;
                  
                  return (
                    <g key={planet.name}>
                      {/* Connection line to center */}
                      <motion.line
                        x1={centerX}
                        y1={centerY}
                        x2={pos.x}
                        y2={pos.y}
                        stroke={planet.color}
                        strokeWidth={isHovered ? "2" : "1"}
                        strokeOpacity={isHovered ? "0.6" : "0.3"}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                      
                      {/* Planet circle */}
                      <motion.circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isHovered ? "16" : "12"}
                        fill={planet.color}
                        stroke="white"
                        strokeWidth="2"
                        className="cursor-pointer"
                        onClick={() => setSelectedPlanet(planet)}
                        onMouseEnter={() => setHoveredPlanet(planet.name)}
                        onMouseLeave={() => setHoveredPlanet(null)}
                        whileHover={{ scale: 1.2 }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      />
                      
                      {/* Planet symbol */}
                      <text
                        x={pos.x}
                        y={pos.y}
                        fill="white"
                        fontSize={isHovered ? "14" : "12"}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="pointer-events-none font-bold"
                      >
                        {planet.symbol}
                      </text>
                    </g>
                  );
                })}

                {/* Center point */}
                <circle
                  cx={centerX}
                  cy={centerY}
                  r="4"
                  fill="white"
                  opacity="0.5"
                />
              </svg>

              <p className="text-center text-sm text-gray-400 mt-4">
                Click on any planet to learn more about its influence
              </p>
            </div>
          )}
        </Card>

        {/* Planet details dialog */}
        <Dialog open={!!selectedPlanet} onOpenChange={() => setSelectedPlanet(null)}>
          <DialogContent className="cosmic-gradient border-white/20">
            {selectedPlanet && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-serif flex items-center gap-3">
                    <span
                      className="text-4xl"
                      style={{ color: selectedPlanet.color }}
                    >
                      {selectedPlanet.symbol}
                    </span>
                    <span className="text-gradient">{selectedPlanet.name}</span>
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-sm text-gray-400">Sign</div>
                      <div className="text-lg font-medium">{selectedPlanet.sign}</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-sm text-gray-400">House</div>
                      <div className="text-lg font-medium">{selectedPlanet.house}</div>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Meaning</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {selectedPlanet.description}
                    </p>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}