import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightElement, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#14213D] mb-1.5">
            {label}
            {props.required && <span className="text-[#DC3545] ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#52657A]">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={`
              w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-[#14213D]
              placeholder:text-[#9AA9B8] transition-colors duration-150
              focus:outline-none focus:ring-2 focus:ring-[#168BEB]/30 focus:border-[#0756A6]
              disabled:bg-[#EAF2F9] disabled:text-[#9AA9B8] disabled:cursor-not-allowed
              ${leftIcon ? 'pl-10' : ''}
              ${rightElement ? 'pr-10' : ''}
              ${error ? 'border-[#DC3545] focus:ring-[#DC3545]/30 focus:border-[#DC3545]' : 'border-[#DCE6F0]'}
              ${className}
            `}
            {...props}
          />
          {rightElement && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {rightElement}
            </div>
          )}
        </div>
        {error && <p className="mt-1 text-xs text-[#DC3545]">{error}</p>}
        {!error && helperText && <p className="mt-1 text-xs text-[#52657A]">{helperText}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#14213D] mb-1.5">
            {label}
            {props.required && <span className="text-[#DC3545] ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          className={`
            w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-[#14213D]
            transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-[#168BEB]/30 focus:border-[#0756A6]
            disabled:bg-[#EAF2F9] disabled:text-[#9AA9B8]
            ${error ? 'border-[#DC3545]' : 'border-[#DCE6F0]'}
            ${className}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1 text-xs text-[#DC3545]">{error}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#14213D] mb-1.5">
            {label}
            {props.required && <span className="text-[#DC3545] ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-[#14213D]
            placeholder:text-[#9AA9B8] transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-[#168BEB]/30 focus:border-[#0756A6]
            ${error ? 'border-[#DC3545]' : 'border-[#DCE6F0]'}
            ${className}
          `}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-[#DC3545]">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', ...props }, ref) => (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <input
        ref={ref}
        type="checkbox"
        className={`w-4 h-4 rounded border-[#DCE6F0] text-[#FF791F] focus:ring-[#FF791F] ${className}`}
        {...props}
      />
      <span className="text-sm text-[#14213D]">{label}</span>
    </label>
  )
);
Checkbox.displayName = 'Checkbox';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className = '', ...props }, ref) => (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <input
        ref={ref}
        type="radio"
        className={`w-4 h-4 border-[#DCE6F0] text-[#FF791F] focus:ring-[#FF791F] ${className}`}
        {...props}
      />
      <span className="text-sm text-[#14213D]">{label}</span>
    </label>
  )
);
Radio.displayName = 'Radio';
