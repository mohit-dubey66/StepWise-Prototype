import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Check, 
  Star, 
  Zap, 
  Brain, 
  Users, 
  BookOpen, 
  TrendingUp,
  X,
  CreditCard,
  Shield,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedButton from '../components/AnimatedButton';

interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  badge?: string;
  features: string[];
  popular?: boolean;
}

interface FAQ {
  question: string;
  answer: string;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Monthly Plan',
    monthlyPrice: 299,
    yearlyPrice: 299,
    features: [
      'Access to all skill paths',
      'Weekly skill unlocks',
      'Industry insights',
      'Progress tracking',
      'Community access',
      'Email support'
    ]
  },
  {
    id: 'premium',
    name: 'Yearly Plan',
    monthlyPrice: 2999,
    yearlyPrice: 2999,
    badge: 'Best Value',
    popular: true,
    features: [
      'Everything in Monthly Plan',
      'AI-powered recommendations',
      'Advanced analytics',
      'Priority support',
      'Exclusive content',
      '1-on-1 career consultation'
    ]
  }
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager at Google",
    text: "StepWise helped me land my PM role in 3 months! The structured approach made all the difference.",
    avatar: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face"
  },
  {
    name: "Marcus Johnson",
    role: "Data Scientist at Netflix",
    text: "The AI insights were spot-on. I went from analyst to data scientist faster than I ever imagined.",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face"
  },
  {
    name: "Emily Rodriguez",
    role: "UX Designer at Airbnb",
    text: "The peer benchmarking feature kept me motivated. Now I'm designing experiences for millions of users!",
    avatar: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face"
  }
];

const faqs: FAQ[] = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes! You can cancel your subscription at any time. Your access will continue until the end of your current billing period."
  },
  {
    question: "What happens after my free trial?",
    answer: "After your 7-day free trial, you'll be automatically enrolled in the plan you selected. You can cancel before the trial ends to avoid charges."
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 30-day money-back guarantee. If you're not satisfied with StepWise Premium, we'll refund your payment in full."
  },
  {
    question: "Can I switch between plans?",
    answer: "Absolutely! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
  },
  {
    question: "Is my payment information secure?",
    answer: "Yes, we use industry-standard encryption and work with trusted payment processors to keep your information safe."
  }
];

const PricingPage: React.FC = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePlanSelect = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePaymentConfirm = () => {
    setShowPaymentModal(false);
    setPaymentSuccess(true);
    setTimeout(() => setPaymentSuccess(false), 4000);
  };

  const getPrice = (plan: PricingPlan) => {
    return plan.id === 'starter' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  const getPeriod = (plan: PricingPlan) => {
    return plan.id === 'starter' ? '/month' : '/year';
  };

  return (
    <PageTransition>
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-powder-200/30">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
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
                  <span className="text-sm font-medium hidden sm:inline">Back to Dashboard</span>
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
      
      <div className="min-h-screen bg-gradient-to-br from-powder-50 to-lavender-50">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-5xl font-bold text-powder-900 mb-6">
              Unlock Your Career Potential with{' '}
              <span className="text-lavender-600">StepWise Premium</span>
            </h1>
            <p className="text-lg sm:text-xl text-powder-600 mb-8 max-w-2xl mx-auto">
              Try free for 7 days, then choose the plan that works best for you.
            </p>
          </motion.div>

          <div className="mb-8">
            <p className="text-center text-powder-600">
              Choose the plan that works best for your learning journey
            </p>
          </div>
        </div>

        {/* Free Trial Section */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 mb-8 sm:mb-12">
          <motion.div
            className="bg-gradient-to-r from-sage-50 to-lavender-50 rounded-xl sm:rounded-2xl p-4 sm:p-8 border-2 border-sage-200 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex items-center justify-center mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sage-500 rounded-full flex items-center justify-center mr-3">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-sage-900">7-Day Free Trial</h3>
              <span className="ml-3 px-3 py-1 bg-sage-200 text-sage-800 text-sm font-bold rounded-full">
                Included in every plan
              </span>
            </div>
            <p className="text-sm sm:text-base text-sage-700 mb-6 max-w-2xl mx-auto">
              Start your journey with full access to StepWise Premium features. No credit card required.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {[
                { icon: BookOpen, text: 'Skill Path Starter (first 2 steps)' },
                { icon: Brain, text: 'Basic AI Nudge (1 per week)' },
                { icon: TrendingUp, text: 'Short-term Skill Reflection Log' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-2 text-sage-800"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (index * 0.1), duration: 0.4 }}
                >
                  <Check className="w-5 h-5 text-sage-600 flex-shrink-0" />
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Pricing Plans */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 mb-12 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                className={`relative bg-white rounded-3xl shadow-xl border-2 p-8 ${
                  plan.popular 
                    ? 'border-lavender-400 ring-4 ring-lavender-100' 
                    : 'border-powder-200'
                }`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + (index * 0.1), duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-lavender-500 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold">
                      Best Value
                    </span>
                  </div>
                )}

                {plan.badge && (
                  <div className="absolute -top-2 -right-2">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-powder-900 mb-4">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl sm:text-5xl font-bold text-lavender-600">
                      ₹{getPrice(plan)}
                    </span>
                    <span className="text-powder-600 ml-2">
                      {getPeriod(plan)}
                    </span>
                  </div>
                  {plan.id === 'premium' && (
                    <p className="text-sm text-powder-500">
                      Save ₹588 compared to monthly billing
                    </p>
                  )}
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + (featureIndex * 0.05), duration: 0.4 }}
                    >
                      <Check className="w-5 h-5 text-lavender-500 flex-shrink-0" />
                      <span className="text-powder-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <AnimatedButton
                  onClick={() => handlePlanSelect(plan)}
                  variant={plan.popular ? 'primary' : 'secondary'}
                  size="lg"
                  className="w-full"
                >
                  {plan.popular ? (
                    <>
                      <Zap className="w-5 h-5 mr-2" />
                      Get Yearly Plan
                    </>
                  ) : (
                    <>
                      Start Monthly Plan
                    </>
                  )}
                </AnimatedButton>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 mb-12 sm:mb-16">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-powder-900 mb-4">
              Trusted by Career Changers
            </h2>
            <p className="text-sm sm:text-base text-powder-600">
              Join thousands who've transformed their careers with StepWise
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-8 shadow-lg border border-powder-200"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-lg text-powder-700 mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className="flex items-center justify-center space-x-3">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-powder-900">
                      {testimonials[currentTestimonial].name}
                    </p>
                    <p className="text-xs sm:text-sm text-powder-600">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Testimonial indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial ? 'bg-lavender-500' : 'bg-powder-300'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 mb-12 sm:mb-16">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-powder-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-powder-600">
              Everything you need to know about StepWise Premium
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-lg sm:rounded-xl border border-powder-200 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + (index * 0.05), duration: 0.4 }}
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 text-left flex items-center justify-between hover:bg-powder-50 transition-colors duration-200"
                >
                  <span className="text-sm sm:text-base font-semibold text-powder-900">{faq.question}</span>
                  {expandedFAQ === index ? (
                    <ChevronUp className="w-5 h-5 text-powder-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-powder-500" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-3 sm:pb-4 text-sm sm:text-base text-powder-600">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Signals */}
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 pb-12 sm:pb-16">
          <motion.div
            className="bg-powder-100 rounded-xl sm:rounded-2xl p-4 sm:p-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <div className="flex items-center justify-center space-x-4 sm:space-x-8 text-powder-600">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span className="text-xs sm:text-sm font-medium">Secure Payments</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span className="text-xs sm:text-sm font-medium hidden sm:inline">10,000+ Happy Users</span>
                <span className="text-xs sm:text-sm font-medium sm:hidden">10k+ Users</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5" />
                <span className="text-xs sm:text-sm font-medium hidden sm:inline">30-Day Guarantee</span>
                <span className="text-xs sm:text-sm font-medium sm:hidden">30-Day</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Payment Modal */}
        <AnimatePresence>
          {showPaymentModal && selectedPlan && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                onClick={() => setShowPaymentModal(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed inset-4 sm:inset-8 md:inset-16 lg:inset-24 xl:inset-32 bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
              >
                <div className="h-full flex flex-col">
                  <div className="bg-gradient-to-r from-lavender-500 to-sage-500 p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-bold mb-2">StepWise Premium</h2>
                        <p className="text-white/90">Complete your subscription</p>
                      </div>
                      <button
                        onClick={() => setShowPaymentModal(false)}
                        className="p-2 rounded-full hover:bg-white/20 transition-colors duration-200"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-grow p-6 overflow-y-auto">
                    <div className="max-w-md mx-auto">
                      <div className="bg-powder-50 rounded-xl p-4 mb-6">
                        <h3 className="font-semibold text-powder-900 mb-2">
                          {selectedPlan.name}
                        </h3>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-lavender-600">
                            ₹{getPrice(selectedPlan)}
                          </span>
                          <span className="text-powder-600">
                            {getPeriod(selectedPlan)}
                          </span>
                        </div>
                        {selectedPlan.id === 'premium' && (
                          <p className="text-sm text-green-600 mt-1">
                            Best value for serious learners
                          </p>
                        )}
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                        <div className="flex items-center space-x-2 text-yellow-800">
                          <CreditCard className="w-5 h-5" />
                          <span className="font-medium">Demo Mode</span>
                        </div>
                        <p className="text-sm text-yellow-700 mt-1">
                          Payment processing is mocked in this prototype. No real charges will be made.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-powder-700 mb-2">
                            Email Address
                          </label>
                          <input
                            type="email"
                            placeholder="your@email.com"
                            className="w-full px-4 py-3 border border-powder-300 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-powder-700 mb-2">
                            Card Number
                          </label>
                          <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            className="w-full px-4 py-3 border border-powder-300 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-powder-700 mb-2">
                              Expiry
                            </label>
                            <input
                              type="text"
                              placeholder="MM/YY"
                              className="w-full px-4 py-3 border border-powder-300 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-powder-700 mb-2">
                              CVC
                            </label>
                            <input
                              type="text"
                              placeholder="123"
                              className="w-full px-4 py-3 border border-powder-300 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 border-t border-powder-200">
                    <div className="flex space-x-4">
                      <AnimatedButton
                        onClick={() => setShowPaymentModal(false)}
                        variant="outline"
                        size="lg"
                        className="flex-1"
                      >
                        Cancel
                      </AnimatedButton>
                      <AnimatedButton
                        onClick={handlePaymentConfirm}
                        size="lg"
                        className="flex-1"
                      >
                        <CreditCard className="w-5 h-5 mr-2" />
                        Confirm Payment
                      </AnimatedButton>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Success Modal */}
        <AnimatePresence>
          {paymentSuccess && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed inset-4 sm:inset-16 md:inset-24 lg:inset-32 xl:inset-40 bg-white rounded-3xl shadow-2xl z-50 flex items-center justify-center"
              >
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-powder-900 mb-4">
                    Welcome to StepWise Premium!
                  </h2>
                  <p className="text-lg text-powder-600 mb-6">
                    You've successfully subscribed to StepWise Premium. Your 7-day free trial starts now!
                  </p>
                  <Link to="/skills">
                    <AnimatedButton size="lg">
                      Start Learning
                    </AnimatedButton>
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
};

export default PricingPage;