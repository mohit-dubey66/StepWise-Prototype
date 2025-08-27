import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Zap } from 'lucide-react';

interface WeeklyProgressTrackerProps {
  currentWeek: number;
  totalWeeks: number;
  completedWeeks: number[];
  fastForwardMode: boolean;
  onToggleFastForward: () => void;
}

const WeeklyProgressTracker: React.FC<WeeklyProgressTrackerProps> = ({
  currentWeek,
  totalWeeks,
  completedWeeks,
  fastForwardMode,
  onToggleFastForward
}) => {
  // Cap the current week display to not exceed total weeks
  const displayCurrentWeek = Math.min(currentWeek, totalWeeks);
  const progressPercentage = Math.round((completedWeeks.length / totalWeeks) * 100);

  return (
    <motion.div 
      className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-powder-200 mb-6 sm:mb-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-lavender-100 rounded-xl flex items-center justify-center">
            <Calendar className="w-5 h-5 text-lavender-600" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-powder-900">
              Week {displayCurrentWeek} of {totalWeeks}
            </h2>
            <p className="text-sm text-powder-600 mb-1">
              {completedWeeks.length} industry-ready skills completed
            </p>
            <p className="text-xs text-powder-500 hidden sm:block">
              {progressPercentage}% of your 2025 skill path complete
            </p>
          </div>
        </div>
        
        {/* Fast Forward Toggle for Demo */}
        <motion.button
          onClick={onToggleFastForward}
          className={`
            inline-flex items-center px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs font-medium transition-all duration-200
            ${fastForwardMode 
              ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' 
              : 'bg-powder-100 text-powder-600 hover:bg-powder-200'
            }
          `}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Zap className="w-3 h-3 mr-1" />
          <span className="hidden sm:inline">{fastForwardMode ? 'Demo Mode' : 'Normal'}</span>
          <span className="sm:hidden">{fastForwardMode ? 'Demo' : 'Normal'}</span>
        </motion.button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-powder-700">Learning Progress</span>
          <span className="text-sm font-medium text-lavender-600">{progressPercentage}%</span>
        </div>
        <div className="w-full bg-powder-200 rounded-full h-1.5 sm:h-2 overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-lavender-500 to-sage-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Week Steps Indicator */}
      <div className="flex items-center justify-between">
        {Array.from({ length: totalWeeks }, (_, index) => {
          const weekNum = index + 1;
          const isCompleted = completedWeeks.includes(weekNum);
          const isCurrent = weekNum === displayCurrentWeek;
          const isUnlocked = weekNum <= displayCurrentWeek;
          
          return (
            <motion.div
              key={weekNum}
              className={`
                flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full text-xs font-bold transition-all duration-200
                ${isCompleted 
                  ? 'bg-lavender-500 text-white' 
                  : isCurrent
                  ? 'bg-lavender-200 text-lavender-700 ring-2 ring-lavender-400'
                  : isUnlocked
                  ? 'bg-powder-200 text-powder-600'
                  : 'bg-powder-100 text-powder-400'
                }
              `}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              whileHover={isUnlocked ? { scale: 1.1 } : {}}
            >
              {weekNum}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default WeeklyProgressTracker;