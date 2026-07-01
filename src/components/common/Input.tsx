import { cn } from '@/utils/cn';
import { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="form-control w-full">
        {label && (
          <label className="label">
            <span className="label-text">{label}</span>
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'input input-bordered w-full',
            error && 'input-error',
            className
          )}
          {...props}
        />
        {error && (
          <span className="label-text-alt text-error mt-1">{error}</span>
        )}
      </div>
    );
  }
);