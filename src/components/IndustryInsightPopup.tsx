import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Briefcase, Star } from 'lucide-react';
import { Skill } from '../data/skillsData';

interface IndustryInsightPopupProps {
  skill: Skill | null;
  isVisible: boolean;
  onClose: () => void;
}

const IndustryInsightPopup: React.FC<IndustryInsightPopupProps> = ({
  skill,
  isVisible,
  onClose
}) => {
  if (!skill) return null;

  const getDemandColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'text-red-600 bg-red-100';
      case 'Very High': return 'text-orange-600 bg-orange-100';
      case 'High': return 'text-green-600 bg-green-100';
      default: return 'text-powder-600 bg-powder-100';
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-4 sm:inset-8 md:inset-16 lg:inset-24 bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-lavender-500 to-sage-500 p-6 text-white">
                <div className="flex items-start justify-between">
                  <div className="flex-grow">
                    <h2 className="text-2xl font-bold mb-2">{skill.name}</h2>
                    <p className="text-white/90 text-sm">{skill.description}</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="flex-shrink-0 ml-4 p-2 rounded-full hover:bg-white/20 transition-colors duration-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-grow overflow-y-auto p-6">
                <div className="max-w-2xl mx-auto space-y-8">
                  {/* Industry Relevance */}
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mr-3">
                        <Briefcase className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-powder-900">Why This Matters</h3>
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mt-1 ${getDemandColor(skill.industryRelevance.demandLevel)}`}>
                          <Star className="w-3 h-3 mr-1" />
                          {skill.industryRelevance.demandLevel} Demand
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {skill.industryRelevance.points.map((point, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.4 }}
                          className="flex items-start space-x-3 p-4 bg-green-50 rounded-xl border border-green-200"
                        >
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs font-bold">✓</span>
                          </div>
                          <p className="text-green-800 text-sm leading-relaxed">{point}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Trending Insights */}
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mr-3">
                        <TrendingUp className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-powder-900">Market Trends</h3>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700 mt-1">
                          {skill.trendingInsights.badge}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="p-4 bg-orange-50 rounded-xl border border-orange-200"
                      >
                        <p className="text-orange-800 text-sm leading-relaxed mb-2">
                          {skill.trendingInsights.insight}
                        </p>
                        {skill.trendingInsights.growthStat && (
                          <div className="inline-flex items-center px-2 py-1 bg-orange-200 rounded-full">
                            <TrendingUp className="w-3 h-3 text-orange-700 mr-1" />
                            <span className="text-xs font-bold text-orange-700">
                              {skill.trendingInsights.growthStat}
                            </span>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </div>

                  {/* Skill Details */}
                  <div className="bg-powder-50 rounded-xl p-6 border border-powder-200">
                    <h4 className="font-semibold text-powder-900 mb-3">Skill Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-powder-600">Time Investment</span>
                        <p className="font-medium text-powder-900">{skill.estimatedTime}</p>
                      </div>
                      <div>
                        <span className="text-powder-600">Difficulty</span>
                        <p className="font-medium text-powder-900">{skill.difficulty}</p>
                      </div>
                      <div>
                        <span className="text-powder-600">Resources</span>
                        <p className="font-medium text-powder-900">{skill.resources.length} included</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default IndustryInsightPopup;