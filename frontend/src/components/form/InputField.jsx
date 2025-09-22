import React from 'react';

const InputField = ({ 
  type = 'text', 
  label, 
  name, 
  value, 
  onChange, 
  placeholder, 
  required = false,
  error
}) => {
  return (
    <div className="form-input">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={error ? 'input-error' : ''}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default InputField;