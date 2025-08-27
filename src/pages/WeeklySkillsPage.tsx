import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, BarChart3 } from 'lucide-react';
import confetti from 'canvas-confetti';
import PageTransition from '../components/PageTransition';
import WeeklyProgressTracker from '../components/WeeklyProgressTracker';
import WeeklySkillCard from '../components/WeeklySkillCard';
import MotivationalToast from '../components/MotivationalToast';
import IndustryUnlockBanner from '../components/IndustryUnlockBanner';
import { getRandomMotivationalMessage } from '../utils/theme';
import { skillsData, type Skill } from '../data/skillsData';
import { 
  initializeWeeklyProgress, 
  saveWeeklyProgress, 
  calculateCurrentWeek, 
  getTimeUntilNextWeek,
  isWeekUnlocked,
  isWeekCompleted,
  type WeeklyProgress
} from '../utils/weeklySystem';

const WeeklySkillsPage: React.FC = () => {
  const [roleData, setRoleData] = useState<{ roleId: string; roleName: string; roleIcon: string } | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [weeklyProgress, setWeeklyProgress] = useState<WeeklyProgress>(initializeWeeklyProgress());
  const [currentWeek, setCurrentWeek] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showIndustryBanner, setShowIndustryBanner] = useState(false);
  const [newWeekSkill, setNewWeekSkill] = useState<Skill | null>(null);
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Load role data
    const savedRole = localStorage.getItem('stepwise-role');
    if (savedRole) {
      const role = JSON.parse(savedRole);
      setRoleData(role);
      setSkills(skillsData[role.roleId] || []);
    }

    // Initialize weekly progress
    const progress = initializeWeeklyProgress();
    setWeeklyProgress(progress);
    
    // Calculate current week
    let calculatedWeek = calculateCurrentWeek(progress);
    // Cap the current week to not exceed total skills
    calculatedWeek = Math.min(calculatedWeek, skills.length || 5);
    setCurrentWeek(calculatedWeek);
    
    // Check if a new week has unlocked
    if (calculatedWeek > progress.currentWeek) {
      const updatedProgress = { ...progress, currentWeek: calculatedWeek };
      setWeeklyProgress(updatedProgress);
      saveWeeklyProgress(updatedProgress);
      
      // Show new week notification if there's a skill for this week
      const roleSkills = skillsData[JSON.parse(localStorage.getItem('stepwise-role') || '{}').roleId] || [];
      const newWeekSkill = roleSkills[calculatedWeek - 1];
      if (newWeekSkill && calculatedWeek > 1) {
        setNewWeekSkill(newWeekSkill);
        
        // Check if industry banner was already shown for this week
        const bannerKey = `industry-banner-week-${calculatedWeek}`;
        const bannerShown = localStorage.getItem(bannerKey);
        if (!bannerShown) {
          setShowIndustryBanner(true);
          localStorage.setItem(bannerKey, 'true');
        }
      }
    }
  }, [skills.length]);

  // Separate useEffect for interval management
  useEffect(() => {
    // Clear existing interval
    if (intervalId) {
      clearInterval(intervalId);
    }

    // Only set up interval if we have skills and haven't reached the end
    if (skills.length > 0 && currentWeek <= skills.length) {
      const interval = setInterval(() => {
        const newWeek = calculateCurrentWeek(weeklyProgress);
        const cappedNewWeek = Math.min(newWeek, skills.length);
        
        if (cappedNewWeek !== currentWeek && cappedNewWeek <= skills.length) {
          setCurrentWeek(cappedNewWeek);
          const updatedProgress = { ...weeklyProgress, currentWeek: cappedNewWeek };
          setWeeklyProgress(updatedProgress);
          saveWeeklyProgress(updatedProgress);
          
          // Show notification for new week (only if it's a valid week)
          const newWeekSkill = skills[cappedNewWeek - 1];
          if (newWeekSkill && cappedNewWeek > 1) {
            setNewWeekSkill(newWeekSkill);
            
            // Check if industry banner was already shown for this week
            const bannerKey = `industry-banner-week-${cappedNewWeek}`;
            const bannerShown = localStorage.getItem(bannerKey);
            if (!bannerShown) {
              setShowIndustryBanner(true);
              localStorage.setItem(bannerKey, 'true');
            }
          }
        }
      }, 1000);

      setIntervalId(interval);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [weeklyProgress, currentWeek, skills.length]);

  const handleCompleteSkill = (skillId: number, weekNumber: number) => {
    if (!isWeekCompleted(weekNumber, weeklyProgress.completedWeeks)) {
      const newCompletedWeeks = [...weeklyProgress.completedWeeks, weekNumber];
      const updatedProgress = { ...weeklyProgress, completedWeeks: newCompletedWeeks };
      
      setWeeklyProgress(updatedProgress);
      saveWeeklyProgress(updatedProgress);
      
      // Check if this completes the entire learning path
      if (newCompletedWeeks.length === skills.length) {
        // Trigger confetti for path completion
        setTimeout(() => {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
          });
          
          // Additional confetti bursts
          setTimeout(() => {
            confetti({
              particleCount: 75,
              angle: 60,
              spread: 55,
              origin: { x: 0 }
            });
          }, 250);
          
          setTimeout(() => {
            confetti({
              particleCount: 75,
              angle: 120,
              spread: 55,
              origin: { x: 1 }
            });
          }, 400);
        }, 300);
      }
      
      // Show motivational toast
      setToastMessage(getRandomMotivationalMessage());
      setShowToast(true);
    }
  };

  const handleToggleFastForward = () => {
    const updatedProgress = { 
      ...weeklyProgress, 
      fastForwardMode: !weeklyProgress.fastForwardMode,
      weekStartDate: new Date().toISOString(), // Reset start date when toggling
      currentWeek: 1 // Reset to week 1 when toggling modes
    };
    setWeeklyProgress(updatedProgress);
    saveWeeklyProgress(updatedProgress);
    setCurrentWeek(1); // Also update local state
  };

  if (!roleData || skills.length === 0) {
    return (
      <div className="py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-powder-600">No role selected. Please go back and choose a role first.</p>
          <Link
            to="/role"
            className="inline-flex items-center mt-4 text-lavender-600 hover:text-lavender-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Choose Role
          </Link>
        </div>
      </div>
    );
  }

  const completedCount = weeklyProgress.completedWeeks.length;
  const totalCount = skills.length;
  const timeUntilNextWeek = getTimeUntilNextWeek(weeklyProgress);

  return (
    <PageTransition>
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-powder-200/30">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/" 
                className="text-lg sm:text-xl font-bold text-lavender-600 hover:text-lavender-700 transition-all duration-200"
              >
                StepWise
              </Link>
            </motion.div>
            
            <div className="flex items-center space-x-1 sm:space-x-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/progress"
                  className="inline-flex items-center px-2 sm:px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <BarChart3 className="w-4 h-4 sm:mr-2" />
                  <span className="text-sm font-medium hidden sm:inline">Progress</span>
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/pricing"
                  className="inline-flex items-center px-2 sm:px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <span className="text-xs sm:text-sm font-medium">Pricing</span>
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/profile"
                  className="inline-flex items-center px-2 sm:px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <span className="text-xs sm:text-sm font-medium">Profile</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </header>
      
      <div>
        {/* Industry Unlock Banner */}
        <IndustryUnlockBanner
          isVisible={showIndustryBanner}
          weekNumber={currentWeek}
          skill={newWeekSkill}
          onDismiss={() => setShowIndustryBanner(false)}
        />
        
        <div className="py-8 sm:py-16">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Weekly Progress Tracker */}
        <WeeklyProgressTracker
          currentWeek={currentWeek}
          totalWeeks={skills.length}
          completedWeeks={weeklyProgress.completedWeeks}
          fastForwardMode={weeklyProgress.fastForwardMode}
          onToggleFastForward={handleToggleFastForward}
        />

        {/* Role Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="text-4xl mb-4">{roleData.roleIcon}</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-powder-900 mb-2">
            {roleData.roleName} Skills
          </h1>
          <p className="text-base sm:text-lg text-powder-600 mb-2">
            You're building <span className="font-semibold text-lavender-600">{totalCount} industry-ready skills</span> for 2025
          </p>
          <p className="text-sm text-powder-500">
            {completedCount} of {totalCount} skills completed • Weekly learning path
          </p>
        </motion.div>

        {/* Weekly Skills Grid */}
        <motion.div 
          className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {skills.map((skill, index) => {
            const weekNumber = index + 1;
            const unlocked = isWeekUnlocked(weekNumber, currentWeek);
            const completed = isWeekCompleted(weekNumber, weeklyProgress.completedWeeks);
            const isCurrent = weekNumber === currentWeek && !completed;
            
            return (
              <WeeklySkillCard
                key={skill.id}
                skill={skill}
                weekNumber={weekNumber}
                isUnlocked={unlocked}
                isCompleted={completed}
                isCurrent={isCurrent}
                timeUntilUnlock={weekNumber === currentWeek + 1 ? timeUntilNextWeek : 0}
                onComplete={() => handleCompleteSkill(skill.id, weekNumber)}
              />
            );
          })}
        </motion.div>
        
        {/* Motivational Toast */}
        <MotivationalToast
          message={toastMessage}
          isVisible={showToast}
          onClose={() => setShowToast(false)}
        />
      </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default WeeklySkillsPage;