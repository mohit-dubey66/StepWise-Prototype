import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit3, 
  Mail, 
  Briefcase, 
  BookOpen, 
  Trophy, 
  Flame, 
  TrendingUp,
  Calendar,
  Target,
  Award,
  Play
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedButton from '../components/AnimatedButton';
import { skillsData, roleNames } from '../data/skillsData';
import { initializeWeeklyProgress, calculateCurrentWeek } from '../utils/weeklySystem';

// Mock user data
const mockUser = {
  name: "Ananya Sharma",
  email: "ananya.sharma@example.com",
  tagline: "Aspiring Product Manager | Loves solving problems",
  avatar: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face",
  joinDate: "January 2025",
  streakDays: 5
};

const ProfilePage: React.FC = () => {
  const [roleData, setRoleData] = useState<{ roleId: string; roleName: string; roleIcon: string } | null>(null);
  const [weeklyProgress, setWeeklyProgress] = useState(initializeWeeklyProgress());
  const [currentWeek, setCurrentWeek] = useState(1);
  const [skills, setSkills] = useState<any[]>([]);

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
    setCurrentWeek(calculateCurrentWeek(progress));
  }, []);

  const completedCount = weeklyProgress.completedWeeks.length;
  const totalSkills = skills.length;
  const progressPercentage = totalSkills > 0 ? Math.round((completedCount / totalSkills) * 100) : 0;
  
  // Get current skill
  const currentSkill = skills[Math.min(currentWeek - 1, skills.length - 1)];
  
  // Get trending insight from current skill
  const trendingInsight = currentSkill?.trendingInsights?.insight || "AI-powered learning is transforming career development";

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
            </div>
          </div>
        </div>
      </header>
      
      <div className="py-8 sm:py-16 bg-gradient-to-br from-powder-50 to-lavender-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Profile Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Profile Header Card */}
              <motion.div 
                className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-powder-200"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <div className="text-center">
                  {/* Profile Picture */}
                  <div className="relative inline-block mb-4">
                    <motion.div
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-lavender-200 shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <img 
                        src={mockUser.avatar} 
                        alt={mockUser.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <motion.button
                      className="absolute -bottom-1 -right-1 w-8 h-8 bg-lavender-500 rounded-full flex items-center justify-center shadow-lg hover:bg-lavender-600 transition-colors duration-200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Edit3 className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>

                  {/* Name and Tagline */}
                  <h1 className="text-2xl font-bold text-powder-900 mb-2">
                    {mockUser.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-powder-600 mb-4 leading-relaxed">
                    {mockUser.tagline}
                  </p>
                  
                  {/* Member Since */}
                  <div className="inline-flex items-center px-3 py-1 bg-lavender-100 text-lavender-700 rounded-full text-xs font-medium">
                    <Calendar className="w-3 h-3 mr-1" />
                    Member since {mockUser.joinDate}
                  </div>
                </div>
              </motion.div>

              {/* Key Profile Info Card */}
              <motion.div 
                className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-powder-200"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h2 className="text-lg font-semibold text-powder-900 mb-4 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 text-lavender-600" />
                  Profile Details
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-powder-500" />
                    <div>
                      <p className="text-xs text-powder-500 uppercase tracking-wide">Email</p>
                      <p className="text-sm font-medium text-powder-800">{mockUser.email}</p>
                    </div>
                  </div>
                  
                  {roleData && (
                    <>
                      <div className="flex items-center space-x-3">
                        <div className="text-lg">{roleData.roleIcon}</div>
                        <div>
                          <p className="text-xs text-powder-500 uppercase tracking-wide">Career Track</p>
                          <p className="text-sm font-medium text-powder-800">{roleData.roleName}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Target className="w-4 h-4 text-powder-500" />
                        <div>
                          <p className="text-xs text-powder-500 uppercase tracking-wide">Current Focus</p>
                          <p className="text-sm font-medium text-powder-800">
                            {currentSkill?.name || "Getting Started"}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>

              {/* Achievements Card */}
              <motion.div 
                className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-powder-200"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <h2 className="text-lg font-semibold text-powder-900 mb-4 flex items-center">
                  <Trophy className="w-5 h-5 mr-2 text-lavender-600" />
                  Achievements
                </h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <motion.div 
                    className="text-center p-2 sm:p-3 bg-lavender-50 rounded-xl border border-lavender-200"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-lavender-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <BookOpen className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-base sm:text-lg font-bold text-lavender-700">{completedCount}</p>
                    <p className="text-xs text-lavender-600">Skills Completed</p>
                  </motion.div>
                  
                  <motion.div 
                    className="text-center p-2 sm:p-3 bg-orange-50 rounded-xl border border-orange-200"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Flame className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-base sm:text-lg font-bold text-orange-700">{mockUser.streakDays}</p>
                    <p className="text-xs text-orange-600">Day Streak</p>
                  </motion.div>
                </div>

                {/* Progress Badge */}
                <motion.div 
                  className="mt-4 p-3 bg-gradient-to-r from-sage-50 to-lavender-50 rounded-xl border border-sage-200"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-sage-600" />
                      <span className="text-sm font-medium text-sage-800">Learning Progress</span>
                    </div>
                    <span className="text-sm font-bold text-sage-700">{progressPercentage}%</span>
                  </div>
                  <div className="mt-2 w-full bg-sage-200 rounded-full h-2">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-sage-500 to-lavender-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercentage}%` }}
                      transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column - Learning Journey & Insights */}
            <div className="lg:col-span-2 space-y-6">
              {/* Learning Journey Card */}
              <motion.div 
                className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-powder-200"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <h2 className="text-xl font-semibold text-powder-900 mb-6 flex items-center">
                  <BookOpen className="w-6 h-6 mr-3 text-lavender-600" />
                  Learning Journey
                </h2>

                {roleData && skills.length > 0 ? (
                  <div className="space-y-4">
                    {/* Current Progress Summary */}
                    <div className="bg-lavender-50 rounded-xl p-4 border border-lavender-200">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm sm:text-base font-semibold text-lavender-900">
                          Week {Math.min(currentWeek, skills.length)} of {skills.length}
                        </h3>
                        <span className="text-sm text-lavender-600">
                          {roleData.roleName} Path
                        </span>
                      </div>
                      <p className="text-sm text-lavender-700 mb-3">
                        Currently learning: <span className="font-semibold">{currentSkill?.name || "Getting Started"}</span>
                      </p>
                      <div className="w-full bg-lavender-200 rounded-full h-2">
                        <div 
                          className="h-full bg-lavender-500 rounded-full transition-all duration-1000"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Skills Timeline */}
                    <div className="space-y-3">
                      {skills.slice(0, 5).map((skill, index) => {
                        const weekNum = index + 1;
                        const isCompleted = weeklyProgress.completedWeeks.includes(weekNum);
                        const isCurrent = weekNum === currentWeek && !isCompleted;
                        const isUpcoming = weekNum > currentWeek;

                        return (
                          <motion.div
                            key={skill.id}
                            className={`flex items-center space-x-4 p-3 rounded-xl transition-all duration-200 ${
                              isCompleted 
                                ? 'bg-green-50 border border-green-200' 
                                : isCurrent
                                ? 'bg-lavender-50 border border-lavender-200'
                                : 'bg-powder-50 border border-powder-200'
                            }`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + (index * 0.1), duration: 0.4 }}
                          >
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                              isCompleted 
                                ? 'bg-green-500 text-white' 
                                : isCurrent
                                ? 'bg-lavender-500 text-white'
                                : 'bg-powder-300 text-powder-600'
                            }`}>
                              {isCompleted ? '✓' : weekNum}
                            </div>
                            <div className="flex-grow">
                              <p className={`text-sm sm:text-base font-medium ${
                                isCompleted ? 'text-green-800' : 
                                isCurrent ? 'text-lavender-800' : 
                                'text-powder-600'
                              }`}>
                                Week {weekNum}: {skill.name}
                              </p>
                              <p className="text-xs text-powder-500">
                                {isCompleted ? 'Completed ✅' : 
                                 isCurrent ? 'In Progress' : 
                                 'Upcoming'}
                              </p>
                            </div>
                            <div className={`px-2 py-1 rounded-full text-xs font-medium hidden sm:block ${
                              skill.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                              skill.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {skill.difficulty}
                            </div>
                          </motion.div>
                        );
                      })}
                      
                      {skills.length > 5 && (
                        <div className="text-center py-2">
                          <Link 
                            to="/progress"
                            className="text-sm text-lavender-600 hover:text-lavender-700 font-medium"
                          >
                            View all {skills.length} skills →
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">🎯</div>
                    <p className="text-powder-600 mb-4">Ready to start your learning journey?</p>
                    <Link to="/role">
                      <AnimatedButton size="md">
                        Choose Your Path
                      </AnimatedButton>
                    </Link>
                  </div>
                )}
              </motion.div>

              {/* Industry Insights Card */}
              <motion.div 
                className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-orange-200"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <h2 className="text-xl font-semibold text-orange-900 mb-4 flex items-center">
                  <TrendingUp className="w-6 h-6 mr-3 text-orange-600" />
                  Industry Insights & Motivation
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-orange-200">
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-orange-900 mb-2">
                          Trending Skill: {currentSkill?.trendingInsights?.badge?.replace(/[🔥📈⭐🚀💎📊🔍🧪🌐🗄️🏛️📋📱💰🐍🤖☁️]/g, '').trim() || 'AI in Product Management'}
                        </h3>
                        <p className="text-sm text-orange-800 leading-relaxed">
                          Industry Insight: {trendingInsight}
                        </p>
                        {currentSkill?.trendingInsights?.growthStat && (
                          <div className="mt-2 inline-flex items-center px-2 py-1 bg-orange-200 rounded-full">
                            <span className="text-xs font-bold text-orange-700">
                              📈 {currentSkill.trendingInsights.growthStat}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-orange-200">
                    <h4 className="font-semibold text-orange-900 mb-2">💡 Daily Motivation</h4>
                    <p className="text-sm text-orange-800">
                      "Every expert was once a beginner. Your consistent learning today builds the expertise of tomorrow."
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div 
                className="flex flex-col gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <AnimatedButton
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  <Edit3 className="w-5 h-5 mr-2" />
                  Edit Profile
                </AnimatedButton>
                
                <Link to="/skills" className="w-full">
                  <AnimatedButton
                    size="lg"
                    className="w-full"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Continue Learning
                  </AnimatedButton>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProfilePage;