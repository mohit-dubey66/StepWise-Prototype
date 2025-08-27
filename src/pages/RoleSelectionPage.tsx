import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import AnimatedButton from '../components/AnimatedButton';

interface Role {
  id: string;
  name: string;
  icon: string;
  description: string;
}

const roles: Role[] = [
  { 
    id: "pm", 
    name: "Product Manager", 
    icon: "📊",
    description: "Drive product strategy and execution"
  },
  { 
    id: "da", 
    name: "Data Analyst", 
    icon: "📈",
    description: "Transform data into actionable insights"
  },
  { 
    id: "ux", 
    name: "UX Designer", 
    icon: "🎨",
    description: "Create intuitive user experiences"
  },
  { 
    id: "se", 
    name: "Software Engineer", 
    icon: "💻",
    description: "Build scalable software solutions"
  },
  { 
    id: "dm", 
    name: "Digital Marketer", 
    icon: "📱",
    description: "Drive growth through digital channels"
  },
  { 
    id: "ds", 
    name: "Data Scientist", 
    icon: "🔬",
    description: "Extract insights from complex data"
  },
];

const RoleSelectionPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Load saved role from localStorage
    const savedRole = localStorage.getItem('stepwise-role');
    if (savedRole) {
      const roleData = JSON.parse(savedRole);
      setSelectedRole(roleData.roleId);
    }

  }, []);

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    const role = roles.find(r => r.id === roleId);
    if (role) {
      localStorage.setItem('stepwise-role', JSON.stringify({
        roleId: role.id,
        roleName: role.name,
        roleIcon: role.icon
      }));
    }
  };

  const handleContinue = () => {
    if (selectedRole) {
      navigate('/skills');
    }
  };

  return (
    <PageTransition>
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-powder-200/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/" 
                className="text-xl font-bold text-lavender-600 hover:text-lavender-700 transition-all duration-200"
              >
                StepWise
              </Link>
            </motion.div>
            
            <div className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/pricing"
                  className="inline-flex items-center px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <span className="text-sm font-medium">Pricing</span>
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/profile"
                  className="inline-flex items-center px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <span className="text-sm font-medium">Profile</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="py-8 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-powder-900 mb-4">
            Choose your target role
          </h1>
          <p className="text-lg text-powder-600 max-w-2xl mx-auto">
            StepWise will guide you with the most relevant skills for this role.
          </p>
        </motion.div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              className={`
                relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-2 cursor-pointer transition-all duration-300
                ${selectedRole === role.id 
                  ? 'border-lavender-400 bg-lavender-50 shadow-lg' 
                  : 'border-powder-200 hover:border-lavender-200 hover:bg-lavender-50/50 hover:shadow-md'
                }
              `}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (index * 0.1), duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRoleSelect(role.id)}
            >
              {/* Selection Indicator */}
              {selectedRole === role.id && (
                <motion.div 
                  className="absolute -top-2 -right-2 w-6 h-6 bg-lavender-500 rounded-full flex items-center justify-center shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}

              {/* Role Icon */}
              <div className="text-4xl mb-4 text-center">
                {role.icon}
              </div>

              {/* Role Info */}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-powder-900 mb-2">
                  {role.name}
                </h3>
                <p className="text-sm text-powder-600">
                  {role.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Continue Button */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <AnimatedButton
            onClick={handleContinue}
            disabled={!selectedRole}
            size="lg"
          >
            Continue to Skills
            {selectedRole && (
              <div className="ml-2 w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">
                <ArrowLeft className="w-3 h-3 rotate-180" />
              </div>
            )}
          </AnimatedButton>
          
          {!selectedRole && (
            <p className="text-sm text-powder-500 mt-3">
              Please select a role to continue
            </p>
          )}
        </motion.div>
      </div>
      </div>
    </PageTransition>
  );
};

export default RoleSelectionPage;