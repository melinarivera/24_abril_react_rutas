import React from 'react';

type FormHeaderProps = {
  title: string;
  subtitle?: string;
};

const FormHeader: React.FC<FormHeaderProps> = ({ title, subtitle }) => {
  return (
    <header className="form-header">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
};

export default FormHeader;
