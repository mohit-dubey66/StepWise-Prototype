import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, TrendingUp, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Skill } from '../data/skillsData';

interface IndustryUnlockBannerProps {
  isVisible: boolean;
  weekNumber: number;
  skill: Skill | null;
  onDismiss: () => void;
}

const IndustryUnlockBanner: React.FC<IndustryUnlockBannerProps> = ({
  isVisible,
  weekNumber,
  skill,
  onDismiss
}) => {
  useEffect(() => {
    if (isVisible && skill) {
      // Trigger confetti when banner appears
      setTimeout(() => {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.3 }
        });
      }, 300);

      // Auto-dismiss after 6 seconds
      const timer = setTimeout(() => {
        onDismiss();
      }, 6000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, skill, onDismiss]);

  if (!skill) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.9 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-lg w-full mx-4"
        >
          <div className="bg-gradient-to-r from-lavender-500 via-sage-500 to-lavender-600 rounded-2xl shadow-2xl p-6 text-white border-2 border-white/20">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-grow">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex-grow">
                  <motion.h3 
                    className="text-lg font-bold mb-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    🚀 Week {weekNumber} is Ready!
                  </motion.h3>
                  <motion.p 
                    className="text-white/90 text-sm mb-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                  >
                    <span className="font-semibold">{skill.name}</span> is now unlocked
                  </motion.p>
                  
                  {/* Industry Insight */}
                  <motion.div 
                    className="flex items-center space-x-2 bg-white/15 rounded-lg p-2 mt-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    <TrendingUp className="w-4 h-4 text-white flex-shrink-0" />
                    <p className="text-xs text-white/95 leading-tight">
                      {skill.trendingInsights.insight}
                    </p>
                  </motion.div>
                  
                  {/* Trending Badge */}
                  <motion.div 
                    className="inline-flex items-center mt-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                  >
                    <span className="px-2 py-1 bg-white/20 rounded-full text-xs font-bold">
                      {skill.trendingInsights.badge}
                    </span>
                    <span className="ml-2 text-xs text-white/80">
                      {skill.industryRelevance.demandLevel} Demand
                    </span>
                  </motion.div>
                </div>
              </div>
              <button
                onClick={onDismiss}
                className="flex-shrink-0 ml-2 p-1 rounded-full hover:bg-white/20 transition-colors duration-200"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IndustryUnlockBanner;