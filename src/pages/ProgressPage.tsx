import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Lock, RotateCcw, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import PageTransition from '../components/PageTransition';
import AnimatedButton from '../components/AnimatedButton';
import { 
  initializeWeeklyProgress, 
  isWeekCompleted,
  type WeeklyProgress
} from '../utils/weeklySystem';
import { skillsData, type Skill } from '../data/skillsData';


const roleNames: { [key: string]: string } = {
  pm: "Product Manager",
  da: "Data Analyst",
  ux: "UX Designer",
  se: "Software Engineer",
  dm: "Digital Marketer",
  ds: "Data Scientist"
};

const ProgressPage: React.FC = () => {
  const [roleData, setRoleData] = useState<{ roleId: string; roleName: string; roleIcon: string } | null>(null);
  const [weeklyProgress, setWeeklyProgress] = useState<WeeklyProgress>(initializeWeeklyProgress());
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    // Load role data
    const savedRole = localStorage.getItem('stepwise-role');
    if (savedRole) {
      const role = JSON.parse(savedRole);
      setRoleData(role);
      setSkills(skillsData[role.roleId] || []);
    }

    // Load weekly progress
    const progress = initializeWeeklyProgress();
    setWeeklyProgress(progress);

    // Check if path is complete and trigger confetti
    const checkCompletion = () => {
      const savedRole = localStorage.getItem('stepwise-role');
      const savedProgress = localStorage.getItem('stepwise-weekly-progress');
      
      if (savedRole && savedProgress) {
        const role = JSON.parse(savedRole);
        const progress = JSON.parse(savedProgress);
        const roleSkills = skillsData[role.roleId] || [];
        const completedWeeks = progress.completedWeeks || [];
        
        if (roleSkills.length > 0 && completedWeeks.length === roleSkills.length) {
          // Check if confetti was already shown for this completion
          const confettiShown = localStorage.getItem('stepwise-confetti-shown');
          const currentCompletionKey = `${role.roleId}-${completedWeeks.length}`;
          
          if (confettiShown !== currentCompletionKey) {
            // Trigger confetti
            setTimeout(() => {
              confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
              });
              
              // Additional confetti bursts
              setTimeout(() => {
                confetti({
                  particleCount: 50,
                  angle: 60,
                  spread: 55,
                  origin: { x: 0 }
                });
              }, 250);
              
              setTimeout(() => {
                confetti({
                  particleCount: 50,
                  angle: 120,
                  spread: 55,
                  origin: { x: 1 }
                });
              }, 400);
            }, 500);
            
            // Mark confetti as shown
            localStorage.setItem('stepwise-confetti-shown', currentCompletionKey);
          }
        }
      }
    };
    
    checkCompletion();
  }, []);

  const handleResetProgress = () => {
    localStorage.removeItem('stepwise-weekly-progress');
    localStorage.removeItem('stepwise-confetti-shown');
    setWeeklyProgress(initializeWeeklyProgress());
  };

  const completedCount = weeklyProgress.completedWeeks.length;
  const totalCount = skills.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isPathComplete = completedCount === totalCount && totalCount > 0;

  if (!roleData) {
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
                  to="/skills"
                  className="inline-flex items-center px-2 sm:px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <ArrowLeft className="w-4 h-4 sm:mr-2" />
                  <span className="text-sm font-medium hidden sm:inline">Back to Skills</span>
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
      
      <div className="py-8 sm:py-16">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Progress Overview Section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <div className="mb-6">
            <div className="text-4xl mb-4">{roleData.roleIcon}</div>
            <h1 className="text-3xl sm:text-4xl font-bold text-powder-900 mb-4">
              Your Progress
            </h1>
            <p className="text-lg sm:text-xl text-powder-600 mb-6">
              You've completed <span className="font-semibold text-lavender-600">{completedCount} of {totalCount}</span> weeks for your <span className="font-semibold">{roleData.roleName}</span> path.
            </p>
            <p className="text-sm text-powder-500">
              Building industry-ready skills with proven market demand
            </p>
          </div>

          {/* Progress Bar */}
          <motion.div 
            className="max-w-md mx-auto mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-powder-700">Progress</span>
              <span className="text-sm font-medium text-lavender-600">{progressPercentage}% done</span>
            </div>
            <div className="w-full bg-powder-200 rounded-full h-3 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-lavender-500 to-sage-500 rounded-full transition-all duration-1000 ease-out"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Congratulatory State */}
        {isPathComplete ? (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <motion.div 
              className="bg-lavender-50 rounded-3xl p-8 sm:p-12 border border-lavender-200"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            >
              <div className="text-4xl sm:text-6xl mb-6">🎉</div>
              <h2 className="text-2xl sm:text-4xl font-bold text-powder-900 mb-4">
                Congratulations!
              </h2>
              <p className="text-lg sm:text-xl text-powder-600 mb-8 max-w-md mx-auto">
                You've finished this learning path! You're now ready to take on {roleData.roleName} challenges.
              </p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                <AnimatedButton
                  onClick={handleResetProgress}
                  variant="secondary"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Restart Path
                </AnimatedButton>
                <Link to="/role">
                  <AnimatedButton>
                    <Trophy className="w-4 h-4 mr-2" />
                    Choose New Path
                  </AnimatedButton>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : (
          /* Skill History List */
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-powder-900 mb-6">Learning Path</h2>
            {skills.map((skill, index) => {
              const weekNumber = index + 1;
              const isCompleted = isWeekCompleted(weekNumber, weeklyProgress.completedWeeks);
              
              return (
                <motion.div
                  key={skill.id}
                  className={`
                    bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 transition-all duration-300
                    ${isCompleted 
                      ? 'border-lavender-200 bg-lavender-50' 
                      : 'border-powder-200 bg-powder-50'
                    }
                  `}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (index * 0.1), duration: 0.4 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    {/* Status Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {isCompleted ? (
                        <motion.div 
                          className="w-8 h-8 bg-lavender-500 rounded-full flex items-center justify-center"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.5 + (index * 0.1), type: "spring", stiffness: 300 }}
                        >
                          <Check className="w-5 h-5 text-white" />
                        </motion.div>
                      ) : (
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-powder-300 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-powder-600">{weekNumber}</span>
                        </div>
                      )}
                    </div>

                    {/* Skill Content */}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                              isCompleted ? 'bg-lavender-200 text-lavender-700' : 'bg-powder-200 text-powder-600'
                            }`}>
                              Week {weekNumber}
                            </span>
                          </div>
                          <h3 className={`text-base sm:text-lg font-semibold ${isCompleted ? 'text-lavender-900' : 'text-powder-600'}`}>
                            {skill.name}
                          </h3>
                        </div>
                        <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-1 sm:space-y-0 sm:space-x-2 text-sm">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            skill.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                            skill.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {skill.difficulty}
                          </span>
                          <span className={`text-xs sm:text-sm ${isCompleted ? 'text-lavender-600' : 'text-powder-500'}`}>
                            {skill.estimatedTime}
                          </span>
                        </div>
                      </div>
                      <p className={`text-sm mb-3 ${isCompleted ? 'text-lavender-700' : 'text-powder-500'}`}>
                        {skill.description}
                      </p>
                      
                      {/* Industry Relevance Preview */}
                      {isCompleted && (
                        <div className="mb-3 p-2 bg-green-50 rounded-lg border border-green-200">
                          <p className="text-xs text-green-700">
                            <span className="font-semibold">Industry Impact:</span> {skill.industryRelevance.points[0]}
                          </p>
                        </div>
                      )}
                      
                      {/* Status Badge */}
                      <div className="flex items-center">
                        {isCompleted ? (
                          <motion.span 
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-lavender-100 text-lavender-700"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 + (index * 0.1), duration: 0.3 }}
                          >
                            <Check className="w-3 h-3 mr-1" />
                            Completed
                          </motion.span>
                        ) : (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-powder-200 text-powder-600">
                            Week {weekNumber}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Reset Option for Non-Complete Paths */}
        {!isPathComplete && completedCount > 0 && (
          <motion.div 
            className="text-center mt-12 pt-8 border-t border-slate-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            <motion.button
              onClick={handleResetProgress}
              className="inline-flex items-center px-4 py-2 text-powder-500 hover:text-powder-700 font-medium transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Progress
            </motion.button>
          </motion.div>
        )}
      </div>
      </div>
    </PageTransition>
  );
};

export default ProgressPage;