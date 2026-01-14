
import React from 'react';

interface InputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  prefix?: string;
  type?: string;
  formatAsCurrency?: boolean;
}

const Input: React.FC<InputProps> = ({ label, name, value, onChange, prefix, type = 'number', formatAsCurrency = false }) => {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="font-semibold mb-2 text-gray-700">{label}</label>
      <div className="flex">
        {prefix && <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500">{prefix}</span>}
        <input
          type={formatAsCurrency ? 'text' : type}
          inputMode={formatAsCurrency ? 'numeric' : undefined}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full p-3 border border-gray-300 focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition ${prefix ? 'rounded-r-md' : 'rounded-md'}`}
          placeholder="0,00"
          {...(!formatAsCurrency && { step: "0.01", min: "0" })}
        />
      </div>
    </div>
  );
};

export default Input;
