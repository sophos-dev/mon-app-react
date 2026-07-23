import React from 'react';

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  isTextArea?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  isTextArea = false,
}) => {
  const baseInputStyles = `w-full px-4 py-2 rounded-lg border transition-all duration-200 
    bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 
    focus:outline-none focus:ring-2 ${
      error
        ? 'border-red-500 focus:ring-red-200 dark:focus:ring-red-900/50'
        : 'border-slate-300 dark:border-slate-700 focus:ring-blue-500/20 focus:border-blue-500'
    }`;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label htmlFor={name} className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      
      {isTextArea ? (
        <textarea
          id={name}
          name={name}
          rows={4}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseInputStyles}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseInputStyles}
        />
      )}

      {/* Message d'erreur conditionnel */}
      {error && (
        <span className="text-xs text-red-500 dark:text-red-400 font-medium animate-fadeIn">
          {error}
        </span>
      )}
    </div>
  );
};