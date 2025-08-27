import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, X } from 'lucide-react';

interface NewWeekNotificationProps {
  isVisible: boolean;
  weekNumber: number;
  skillName: string;
  onDismiss: () => void;
}

const NewWeekNotification: React.FC<NewWeekNotificationProps> = ({
  isVisible,
  weekNumber,
  skillName,
  onDismiss
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onDismiss();
      }, 5000); // Auto-dismiss after 5 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onDismiss]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4"
        >
          <div className="bg-gradient-to-r from-lavender-500 to-sage-500 rounded-2xl shadow-2xl p-6 text-white">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-bold mb-1">
                    🚀 Week {weekNumber} is Ready!
                  </h3>
                  <p className="text-white/90 text-sm">
                    Your new skill is unlocked: <span className="font-semibold">{skillName}</span>
                  </p>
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

export default NewWeekNotification;