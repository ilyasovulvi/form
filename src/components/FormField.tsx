import React from 'react';

interface FormFieldProps {
    label: string;
    name: string;
    type?: 'text' | 'email' | 'password';
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
    error?: string;
    isValidating?: boolean;
    placeholder?: string;
}

const FormField: React.FC<FormFieldProps> = ({
    label,
    name, 
    type = 'text',
    value,
    onChange,
    onBlur,
    error,
    isValidating,
    placeholder,
}) => {
  return (
    <div style={{ marginBottom: '20px', textAlign: 'left', width: '100%', boxSizing: 'border-box' }}>
      <label 
        htmlFor={name} 
        style={{ display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '14px' }}
      >
        {label}
      </label>
      <div style={{ position: 'relative', width: '100%', boxSizing: 'border-box' }}>
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '6px',
            border: `1px solid ${error ? '#dc3545' : '#ccc'}`,
            fontSize: '16px',
            boxSizing: 'border-box',
            outline: 'none',
          }}
        />
        {isValidating && (
          <span style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '12px',
            color: '#666'
          }}>
            Checking...
          </span>
        )}
      </div>
      {error && (
        <div style={{ 
            color: '#dc3545', 
            fontSize: '13px', 
            marginTop: '5px', 
            fontWeight: '500',
            whiteSpace: 'normal',
            overflowWrap: 'anywhere', 
            wordBreak: 'normal',
            width: '100%',
            display: 'block',
            boxSizing: 'border-box'
        }}>
            {error}   
        </div>
      )}
    </div>
  );
};

export default FormField;