import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils';

const inputVariants = cva(
  'flex w-full border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'rounded-lg',
        filled: 'rounded-lg bg-gray-50 border-gray-200',
        underlined: 'rounded-none border-x-0 border-t-0 border-b-2 bg-transparent px-0 focus:ring-0',
      },
      inputSize: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-3',
        lg: 'h-12 px-4',
      },
      state: {
        default: '',
        error: 'border-error-500 focus:border-error-500 focus:ring-error-500/20',
        success: 'border-success-500 focus:border-success-500 focus:ring-success-500/20',
        warning: 'border-warning-500 focus:border-warning-500 focus:ring-warning-500/20',
      },
    },
    defaultVariants: {
      variant: 'default',
      inputSize: 'md',
      state: 'default',
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  inputSize?: 'sm' | 'md' | 'lg';
  label?: string;
  error?: string;
  success?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    className,
    variant,
    inputSize,
    state,
    type = 'text',
    label,
    error,
    success,
    helperText,
    leftIcon,
    rightIcon,
    leftAddon,
    rightAddon,
    id,
    ...props
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const computedState = error ? 'error' : success ? 'success' : (state || 'default');

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {leftAddon && (
            <div className="absolute inset-y-0 left-0 flex items-center">
              <span className="px-3 text-gray-500 text-sm border-r border-gray-300">
                {leftAddon}
              </span>
            </div>
          )}
          
          {leftIcon && !leftAddon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="text-gray-400">{leftIcon}</span>
            </div>
          )}
          
          <input
            type={type}
            className={cn(
              inputVariants({ variant, inputSize, state: computedState, className }),
              leftIcon && !leftAddon && 'pl-10',
              rightIcon && !rightAddon && 'pr-10',
              leftAddon && 'pl-16',
              rightAddon && 'pr-16'
            )}
            ref={ref}
            id={inputId}
            {...props}
          />
          
          {rightIcon && !rightAddon && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-400">{rightIcon}</span>
            </div>
          )}
          
          {rightAddon && (
            <div className="absolute inset-y-0 right-0 flex items-center">
              <span className="px-3 text-gray-500 text-sm border-l border-gray-300">
                {rightAddon}
              </span>
            </div>
          )}
        </div>
        
        {(error || success || helperText) && (
          <p className={cn(
            'mt-1.5 text-xs',
            error && 'text-error-600',
            success && 'text-success-600',
            !error && !success && 'text-gray-500'
          )}>
            {error || success || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };