import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, TrendingUp, Clock, User, CreditCard } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedButton from '../components/AnimatedButton';

const LandingPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="relative">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-powder-200/30">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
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
            
            {/* Center Navigation Links */}
            <div className="hidden sm:flex items-center space-x-4 sm:space-x-8">
              <Link 
                to="/role" 
                className="text-sm font-medium text-powder-700 hover:text-lavender-600 transition-colors duration-200"
              >
                Get Started
              </Link>
              <Link 
                to="/pricing" 
                className="text-sm font-medium text-powder-700 hover:text-lavender-600 transition-colors duration-200"
              >
                Pricing
              </Link>
            </div>
            
            {/* Right Side - Profile */}
            <div className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/profile"
                  className="inline-flex items-center px-2 sm:px-3 py-2 text-powder-600 hover:text-lavender-600 hover:bg-lavender-50 rounded-lg transition-all duration-200"
                >
                  <User className="w-4 h-4 sm:mr-2" />
                  <span className="text-sm font-medium hidden sm:inline">Profile</span>
                </Link>
              </motion.div>
            </div>
            
            {/* Mobile Menu - Navigation Links */}
            <div className="sm:hidden flex items-center space-x-2">
              <Link 
                to="/role" 
                className="text-xs font-medium text-powder-700 hover:text-lavender-600 transition-colors duration-200 px-2 py-1"
              >
                Start
              </Link>
              <Link 
                to="/pricing" 
                className="text-xs font-medium text-powder-700 hover:text-lavender-600 transition-colors duration-200 px-2 py-1"
              >
                Pricing
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-2xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-8">
              <motion.div 
                className="inline-flex items-center px-4 py-2 rounded-full bg-lavender-100 text-lavender-700 text-sm font-medium mb-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <Target className="w-4 h-4 mr-2" />
                Career Transformation Made Simple
              </motion.div>
            </div>
            
            <motion.h1 
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-powder-900 leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              One step at a time for your{' '}
              <span className="text-lavender-600 relative">
                career switch
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-lavender-200" viewBox="0 0 100 12" fill="currentColor">
                  <path d="M0 8c30-6 70-6 100 0v4H0z"/>
                </svg>
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl text-powder-600 mb-10 max-w-xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              StepWise helps you learn the next right skill each week — no noise, just progress.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Link to="/role">
                <AnimatedButton size="lg" className="group">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </AnimatedButton>
              </Link>
              
              <div className="text-sm text-powder-500 flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">2 minutes to begin</span>
                <span className="sm:hidden">2 min to start</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-16 bg-white/60 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-powder-900 mb-4">
              Why StepWise Works
            </h2>
            <p className="text-base sm:text-lg text-powder-600">
              A structured approach to skill development
            </p>
          </motion.div>
          
          <div className="grid gap-8 sm:gap-6">
            {[
              {
                icon: Target,
                title: "Focused Learning",
                description: "One skill per week. No overwhelming courses or endless tutorials."
              },
              {
                icon: TrendingUp,
                title: "Progressive Growth", 
                description: "Build skills that compound. Each week builds on the previous."
              },
              {
                icon: Clock,
                title: "Time Efficient",
                description: "Designed for working professionals. Learn in your spare time."
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group bg-white/90 backdrop-blur-sm rounded-2xl p-6 hover:bg-lavender-50/50 transition-all duration-300 shadow-sm hover:shadow-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-lavender-100 rounded-xl flex items-center justify-center group-hover:bg-lavender-200 transition-colors duration-300">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-lavender-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-powder-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-powder-600">
                    {feature.description}
                  </p>
                </div>
              </div>


              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-lavender-400">
        <div className="max-w-2xl mx-auto px-3 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-2xl sm:text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Ready to take the first step?
          </motion.h2>
          <motion.p 
            className="text-lavender-100 text-base sm:text-lg mb-8 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Join thousands who are already transforming their careers, one week at a time.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link to="/role">
              <AnimatedButton variant="secondary" size="lg" className="bg-white text-lavender-600 shadow-lg hover:shadow-xl">
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </AnimatedButton>
            </Link>
          </motion.div>
        </div>
      </section>
      </div>
    </PageTransition>
  );
};

export default LandingPage;