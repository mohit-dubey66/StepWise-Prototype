import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen, ExternalLink, CheckCircle, Lock, Timer } from 'lucide-react';
import AnimatedButton from './AnimatedButton';
import { formatTimeRemaining } from '../utils/weeklySystem';
import { Skill } from '../data/skillsData';
import IndustryInsightPopup from './IndustryInsightPopup';

// Helper function to generate realistic resource URLs
const getResourceUrl = (resource: string, skillName: string): string => {
  const resourceType = resource.split(':')[0].toLowerCase();
  const resourceName = resource.split(':')[1]?.trim() || resource;
  
  // Generate URLs based on resource type and content
  switch (resourceType) {
    case 'article':
      if (resourceName.includes('User Story')) {
        return 'https://www.atlassian.com/agile/project-management/user-stories';
      }
      return 'https://medium.com/search?q=' + encodeURIComponent(resourceName);
    
    case 'guide':
      if (resourceName.includes('Research Methods')) {
        return 'https://www.nngroup.com/articles/which-ux-research-methods/';
      }
      if (resourceName.includes('Visualization Best Practices')) {
        return 'https://www.tableau.com/learn/articles/data-visualization';
      }
      return 'https://www.coursera.org/search?query=' + encodeURIComponent(resourceName);
    
    case 'template':
      if (resourceName.includes('Story Writing')) {
        return 'https://www.productplan.com/glossary/user-story/';
      }
      if (resourceName.includes('Analysis Workbooks')) {
        return 'https://templates.office.com/en-us/data-analysis-tm16400647';
      }
      return 'https://www.template.net/business/analysis/' + encodeURIComponent(resourceName.toLowerCase().replace(/\s+/g, '-'));
    
    case 'tool':
      if (resourceName.includes('Survey Templates')) {
        return 'https://www.surveymonkey.com/mp/survey-templates/';
      }
      if (resourceName.includes('Tableau') || resourceName.includes('Power BI')) {
        return 'https://www.tableau.com/learn/training';
      }
      if (resourceName.includes('Figma')) {
        return 'https://www.figma.com/academy/';
      }
      if (resourceName.includes('Google Analytics')) {
        return 'https://analytics.google.com/analytics/academy/';
      }
      if (resourceName.includes('Google Ads')) {
        return 'https://skillshop.exceedlms.com/student/catalog/list?category_ids=53-google-ads';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' tutorial');
    
    case 'course':
      if (resourceName.includes('SQL')) {
        return 'https://www.codecademy.com/learn/learn-sql';
      }
      if (resourceName.includes('Python')) {
        return 'https://www.codecademy.com/learn/learn-python-3';
      }
      if (resourceName.includes('Statistics')) {
        return 'https://www.khanacademy.org/math/statistics-probability';
      }
      if (resourceName.includes('ML') || resourceName.includes('Machine Learning')) {
        return 'https://www.coursera.org/learn/machine-learning';
      }
      if (resourceName.includes('Algorithm')) {
        return 'https://www.codecademy.com/learn/learn-data-structures-and-algorithms-with-python';
      }
      if (resourceName.includes('Design Fundamentals')) {
        return 'https://www.interaction-design.org/courses/visual-design-the-ultimate-guide';
      }
      if (resourceName.includes('SEO')) {
        return 'https://www.coursera.org/learn/seo-fundamentals';
      }
      return 'https://www.coursera.org/search?query=' + encodeURIComponent(resourceName);
    
    case 'interactive':
      if (resourceName.includes('Git')) {
        return 'https://learngitbranching.js.org/';
      }
      return 'https://www.codecademy.com/search?query=' + encodeURIComponent(resourceName);
    
    case 'tutorial':
      if (resourceName.includes('Excel')) {
        return 'https://support.microsoft.com/en-us/office/excel-help-center-1f1c78ab-a9d9-4266-b518-c6b271cd7db1';
      }
      if (resourceName.includes('Database')) {
        return 'https://www.w3schools.com/sql/';
      }
      return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(resourceName + ' tutorial');
    
    case 'framework':
      if (resourceName.includes('Roadmap')) {
        return 'https://www.productplan.com/learn/product-roadmap-guide/';
      }
      if (resourceName.includes('KPI')) {
        return 'https://www.klipfolio.com/resources/articles/what-is-a-key-performance-indicator';
      }
      if (resourceName.includes('Marketing')) {
        return 'https://blog.hubspot.com/marketing/digital-marketing-plan';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' framework');
    
    case 'workshop':
      if (resourceName.includes('Communication')) {
        return 'https://www.coursera.org/learn/communication-skills';
      }
      if (resourceName.includes('Card Sorting')) {
        return 'https://www.nngroup.com/articles/card-sorting-definition/';
      }
      if (resourceName.includes('Architecture')) {
        return 'https://www.coursera.org/learn/software-architecture';
      }
      return 'https://www.eventbrite.com/d/online/' + encodeURIComponent(resourceName.toLowerCase().replace(/\s+/g, '-')) + '-workshop/';
    
    case 'playbook':
      if (resourceName.includes('Stakeholder')) {
        return 'https://www.mindtools.com/pages/article/newPPM_07.htm';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' playbook');
    
    case 'project':
      if (resourceName.includes('Website')) {
        return 'https://www.freecodecamp.org/learn/responsive-web-design/';
      }
      if (resourceName.includes('BI Dashboard')) {
        return 'https://powerbi.microsoft.com/en-us/learning/';
      }
      if (resourceName.includes('Prediction Model')) {
        return 'https://www.kaggle.com/learn/intro-to-machine-learning';
      }
      return 'https://github.com/search?q=' + encodeURIComponent(resourceName);
    
    case 'exercise':
      if (resourceName.includes('Wireframes')) {
        return 'https://balsamiq.com/learn/';
      }
      if (resourceName.includes('Schema Design')) {
        return 'https://www.lucidchart.com/pages/database-diagram/database-design';
      }
      if (resourceName.includes('Query')) {
        return 'https://www.w3schools.com/sql/sql_exercises.asp';
      }
      return 'https://www.codecademy.com/search?query=' + encodeURIComponent(resourceName);
    
    case 'practice':
      if (resourceName.includes('Coding Challenges')) {
        return 'https://www.hackerrank.com/domains/algorithms';
      }
      if (resourceName.includes('Dataset Analysis')) {
        return 'https://www.kaggle.com/datasets';
      }
      if (resourceName.includes('Style Guide')) {
        return 'https://www.figma.com/templates/';
      }
      return 'https://www.codecademy.com/practice';
    
    case 'case study':
      if (resourceName.includes('Roadmaps')) {
        return 'https://www.productplan.com/roadmap-examples/';
      }
      if (resourceName.includes('System Design')) {
        return 'https://github.com/donnemartin/system-design-primer';
      }
      if (resourceName.includes('Campaigns')) {
        return 'https://blog.hubspot.com/marketing/best-marketing-campaigns';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' case study');
    
    case 'cheatsheet':
      if (resourceName.includes('Git')) {
        return 'https://education.github.com/git-cheat-sheet-education.pdf';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' cheatsheet');
    
    case 'reference':
      if (resourceName.includes('Web Standards')) {
        return 'https://developer.mozilla.org/en-US/docs/Web';
      }
      return 'https://developer.mozilla.org/en-US/search?q=' + encodeURIComponent(resourceName);
    
    case 'lab':
      if (resourceName.includes('Testing')) {
        return 'https://www.nngroup.com/articles/usability-testing-101/';
      }
      return 'https://www.coursera.org/search?query=' + encodeURIComponent(resourceName + ' lab');
    
    case 'analysis':
      if (resourceName.includes('Results')) {
        return 'https://www.nngroup.com/articles/analytics-reports-ux-strategists/';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' analysis guide');
    
    case 'platform':
      if (resourceName.includes('Cloud')) {
        return 'https://aws.amazon.com/training/';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' platform');
    
    case 'library':
      if (resourceName.includes('Pandas')) {
        return 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' library documentation');
    
    case 'gallery':
      if (resourceName.includes('Visualization')) {
        return 'https://www.tableau.com/learn/articles/best-beautiful-data-visualization-examples';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' gallery');
    
    case 'dashboard':
      if (resourceName.includes('Marketing')) {
        return 'https://blog.hubspot.com/marketing/how-to-build-a-marketing-dashboard';
      }
      return 'https://www.google.com/search?q=' + encodeURIComponent(resourceName + ' dashboard template');
    
    default:
      // Fallback for any unmatched resource types
      return 'https://www.google.com/search?q=' + encodeURIComponent(resource + ' ' + skillName);
  }
};

interface WeeklySkillCardProps {
  skill: Skill;
  weekNumber: number;
  isUnlocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  timeUntilUnlock?: number;
  onComplete: () => void;
}

const WeeklySkillCard: React.FC<WeeklySkillCardProps> = ({
  skill,
  weekNumber,
  isUnlocked,
  isCompleted,
  isCurrent,
  timeUntilUnlock = 0,
  onComplete
}) => {
  const [countdown, setCountdown] = useState(timeUntilUnlock);
  const [showInsightPopup, setShowInsightPopup] = useState(false);

  useEffect(() => {
    if (!isUnlocked && timeUntilUnlock > 0) {
      setCountdown(timeUntilUnlock);
      
      const interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1000) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1000;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isUnlocked, timeUntilUnlock]);

  const getDemandColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'bg-red-100 text-red-700';
      case 'Very High': return 'bg-orange-100 text-orange-700';
      case 'High': return 'bg-green-100 text-green-700';
      default: return 'bg-powder-100 text-powder-600';
    }
  };

  return (
    <>
      <motion.div 
        className={`
          bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border-2 transition-all duration-300 cursor-pointer
          ${isCurrent && isUnlocked
            ? 'border-lavender-400 bg-lavender-50 shadow-xl' 
            : isCompleted
            ? 'border-lavender-200 bg-lavender-50/50'
            : isUnlocked
            ? 'border-powder-200 hover:border-lavender-200 hover:bg-lavender-50/30'
            : 'border-powder-200 bg-powder-50 opacity-75'
          }
        `}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={isUnlocked ? { scale: 1.01 } : {}}
      >
      {/* Week Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className={`
            px-2 sm:px-3 py-1 rounded-full text-xs font-bold
            ${isCompleted 
              ? 'bg-lavender-500 text-white' 
              : isCurrent && isUnlocked
              ? 'bg-lavender-200 text-lavender-700'
              : isUnlocked
              ? 'bg-powder-200 text-powder-600'
              : 'bg-powder-100 text-powder-400'
            }
          `}>
            Week {weekNumber}
          </div>
          
          {/* Trending Badge */}
          {isUnlocked && (
            <motion.div
              onClick={() => setShowInsightPopup(true)}
              className="inline-flex items-center px-1 sm:px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              <span className="hidden sm:inline">{skill.trendingInsights.badge}</span>
              <span className="sm:hidden">🔥</span>
            </motion.div>
          )}
          
          {!isUnlocked && (
            <div className="flex items-center space-x-1 text-xs text-powder-500 hidden sm:flex">
              <Timer className="w-3 h-3" />
              <span>Unlocks in {formatTimeRemaining(countdown)}</span>
            </div>
          )}
        </div>

        {/* Status Icon */}
        <div className="flex-shrink-0">
          {isCompleted ? (
            <motion.div 
              className="w-6 h-6 sm:w-8 sm:h-8 bg-lavender-500 rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </motion.div>
          ) : !isUnlocked ? (
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-powder-300 rounded-full flex items-center justify-center">
              <Lock className="w-4 h-4 text-powder-500" />
            </div>
          ) : null}
        </div>
      </div>

      {/* Industry Relevance Section */}
      {isUnlocked && (
        <motion.div
          onClick={() => setShowInsightPopup(true)}
          className="mb-4 p-2 sm:p-3 bg-green-50 rounded-xl border border-green-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-semibold text-green-800">Why This Matters</h4>
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${getDemandColor(skill.industryRelevance.demandLevel)}`}>
              {skill.industryRelevance.demandLevel}
            </span>
          </div>
          <div className="space-y-1">
            {skill.industryRelevance.points.slice(0, 1).map((point, index) => (
              <p key={index} className="text-xs text-green-700 leading-relaxed">
                • {point}
              </p>
            ))}
            {skill.industryRelevance.points.length > 1 && (
              <p className="text-xs text-green-600 font-medium cursor-pointer hover:text-green-700 pointer-events-none">
                Click to see more insights →
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Skill Content */}
      <div className={`${!isUnlocked ? 'opacity-60' : ''}`}>
        <h3 className={`text-lg sm:text-xl font-bold mb-2 ${
          isCompleted ? 'text-lavender-900' : 
          isCurrent && isUnlocked ? 'text-lavender-800' : 
          'text-powder-800'
        }`}>
          {skill.name}
        </h3>
        
        <p className={`text-sm mb-4 ${
          isCompleted ? 'text-lavender-700' : 
          isCurrent && isUnlocked ? 'text-lavender-600' : 
          'text-powder-600'
        }`}>
          {skill.description}
        </p>

        {/* Skill Meta */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
          <div className="flex items-center text-powder-600">
            <Clock className="w-4 h-4 mr-1" />
            <span className="text-xs">{skill.estimatedTime}</span>
          </div>
          <div className="flex items-center">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              skill.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
              skill.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {skill.difficulty}
            </span>
          </div>
        </div>

        {/* Resources (only show if unlocked) */}
        {isUnlocked && (
          <div className="mb-4 sm:mb-6">
            <h4 className="text-sm font-semibold text-powder-900 mb-2 flex items-center">
              <BookOpen className="w-4 h-4 mr-1" />
              Resources
            </h4>
            <div className="space-y-2">
              {skill.resources.slice(0, 1).map((resource, index) => (
                <motion.a
                  key={index}
                  href={getResourceUrl(resource, skill.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-2 bg-powder-50 rounded-lg hover:bg-lavender-100 hover:border-lavender-200 border border-transparent transition-all duration-200 cursor-pointer group"
                  whileHover={{ x: 2 }}
                >
                  <ExternalLink className="w-3 h-3 text-powder-500 group-hover:text-lavender-600 mr-2 transition-colors duration-200" />
                  <span className="text-xs text-powder-700 group-hover:text-lavender-700 transition-colors duration-200">{resource}</span>
                </motion.a>
              ))}
              {skill.resources.length > 1 && (
                <p className="text-xs text-powder-500 pl-5">
                  +{skill.resources.length - 1} more resource{skill.resources.length > 2 ? 's' : ''}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-center">
          {!isUnlocked ? (
            <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-powder-100 text-powder-500 rounded-xl font-medium text-sm">
              <Lock className="w-4 h-4 mr-2" />
              Locked
            </div>
          ) : isCompleted ? (
            <motion.div 
              className="inline-flex items-center px-3 sm:px-4 py-2 bg-lavender-100 text-lavender-700 rounded-xl font-semibold text-sm"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Completed
            </motion.div>
          ) : (
            <AnimatedButton
              onClick={(e) => {
                e.stopPropagation();
                onComplete();
              }}
              size="sm"
              className={isCurrent ? 'shadow-lg' : ''}
              disabled={false}
            >
              <span className="hidden sm:inline">Mark as Complete</span>
              <span className="sm:hidden">Complete</span>
              <CheckCircle className="w-4 h-4 ml-2" />
            </AnimatedButton>
          )}
        </div>
      </div>
      </motion.div>

      {/* Industry Insight Popup */}
      <IndustryInsightPopup
        skill={skill}
        isVisible={showInsightPopup}
        onClose={() => setShowInsightPopup(false)}
      />
    </>
  );
};

export default WeeklySkillCard;