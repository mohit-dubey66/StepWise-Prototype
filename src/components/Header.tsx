import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { User, CreditCard } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const showProfileLink = location.pathname !== '/profile' && location.pathname !== '/';
  const showPricingLink = location.pathname !== '/pricing' && location.pathname !== '/';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-powder-200/30">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/" 
              className="text-2xl font-bold text-lavender-600 hover:text-lavender-700 transition-all duration-200"
            >
              StepWisess
            </Link>
          </motion.div>
          
          <div className="flex items-center space-x-2">
            {showPricingLink && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/pricing"
                  className="inline-flex items-center px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Pricing</span>
                </Link>
              </motion.div>
            )}
            
            {showProfileLink && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/profile"
                  className="inline-flex items-center px-3 py-2 text-lavender-600 hover:text-lavender-700 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <User className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Profile</span>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;