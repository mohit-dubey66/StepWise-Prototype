import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: (e?: React.MouseEvent) => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button'
}) => {
  const baseClasses = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantClasses = {
    primary: disabled 
      ? "bg-powder-200 text-powder-400 cursor-not-allowed"
      : "bg-lavender-500 text-white shadow-lg hover:bg-lavender-600 hover:shadow-xl focus:ring-lavender-500",
    secondary: disabled
      ? "bg-powder-100 text-powder-400 cursor-not-allowed"
      : "bg-white text-lavender-600 border-2 border-lavender-200 hover:bg-lavender-50 focus:ring-lavender-500",
    outline: disabled
      ? "border-2 border-powder-200 text-powder-400 cursor-not-allowed"
      : "border-2 border-lavender-500 text-lavender-600 hover:bg-lavender-50 focus:ring-lavender-500"
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ duration: 0.1 }}
    >
      {children}
    </motion.button>
  );
};

export default AnimatedButton;