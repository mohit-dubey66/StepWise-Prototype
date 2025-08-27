import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, X } from 'lucide-react';

interface ReminderBannerProps {
  hasIncompleteSkill: boolean;
  currentSkillName?: string;
}

const ReminderBanner: React.FC<ReminderBannerProps> = ({ hasIncompleteSkill, currentSkillName }) => {
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if banner was previously dismissed today
    const dismissedDate = localStorage.getItem('stepwise-banner-dismissed');
    const today = new Date().toDateString();
    
    if (dismissedDate === today) {
      setIsDismissed(true);
    } else {
      setIsDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    // Store dismissal for today
    const today = new Date().toDateString();
    localStorage.setItem('stepwise-banner-dismissed', today);
  };

  if (!hasIncompleteSkill || isDismissed) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-gradient-to-r from-sage-50 to-lavender-50 border-l-4 border-sage-400 shadow-sm"
        className="bg-sage-50 border-l-4 border-sage-400 shadow-sm"
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <Clock className="w-5 h-5 text-sage-600" />
              </div>
              <div className="flex-grow">
                <p className="text-sm font-medium text-sage-800">
                  ⏳ Don't forget: Finish your weekly skill 
                  {currentSkillName && (
                    <span className="font-semibold"> "{currentSkillName}"</span>
                  )} to unlock the next step!
                </p>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 ml-4 p-1 rounded-full hover:bg-sage-100 transition-colors duration-200"
              aria-label="Dismiss reminder"
            >
              <X className="w-4 h-4 text-sage-600" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ReminderBanner;