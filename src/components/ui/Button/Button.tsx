import { ButtonHTMLAttributes, FC, ReactNode } from 'react';

import './Button.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const Button: FC<ButtonProps> = ({
  children,
  className,
  type = 'button',
  ...props
}) => {
  const buttonClassName = className ? `button ${className}` : 'button';

  return (
    <button className={buttonClassName} type={type} {...props}>
      {children}
    </button>
  );
};

export default Button;
