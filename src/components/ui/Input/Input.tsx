import { InputHTMLAttributes } from 'react';

import './Input.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id?: string;
  label?: string;
}

const Input = ({
  id,
  label,
  className,
  type = 'text',
  ...props
}: InputProps) => {
  return (
    <div className='input'>
      {label && (
        <label htmlFor={id} className='input__label'>
          {label}
        </label>
      )}
      <input
        className={className ? `input__field ${className}` : 'input__field'}
        id={id}
        type={type}
        {...props}
      />
    </div>
  );
};

export default Input;
