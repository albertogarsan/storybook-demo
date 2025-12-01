
/* 
import './button.css'; */

import { background } from "storybook/theming";

/** Primary UI component for user interaction */
export const Button = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  label,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 transform';

  const variants = {
    primary: 'bg-blue-500 text-white hover:bg-blue-700 hover:shadow-lg focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-300 disabled:hover:bg-blue-300 disabled:shadow-none disabled:transform-none',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 hover:shadow-lg focus:ring-gray-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:hover:bg-gray-300 disabled:shadow-none disabled:transform-none',
    outline: 'border-2 border-blue-600 text-blue-600 bg-white hover:bg-blue-50 hover:border-blue-700 hover:shadow-md focus:ring-blue-500 focus:ring-offset-2 disabled:border-blue-300 disabled:text-blue-300 disabled:hover:bg-white disabled:shadow-none disabled:transform-none',
    danger: 'bg-red-600 text-white hover:bg-red-700 hover:shadow-lg focus:ring-red-500 focus:ring-offset-2 disabled:bg-red-300 disabled:hover:bg-red-300 disabled:shadow-none disabled:transform-none',
    success: 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg focus:ring-green-500 focus:ring-offset-2 disabled:bg-green-300 disabled:hover:bg-green-300 disabled:shadow-none disabled:transform-none',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 hover:shadow-sm focus:ring-gray-400 focus:ring-offset-2 disabled:text-gray-300 disabled:hover:bg-transparent disabled:shadow-none disabled:transform-none'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      type="button"
      variant={variant}
      size={size}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      disabled={disabled}
      label={label}

      {...props}
    >
      {label}
    </button>
  );
};


