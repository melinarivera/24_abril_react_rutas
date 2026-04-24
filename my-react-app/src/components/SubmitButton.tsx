import React from 'react';

type SubmitButtonProps = {
  disabled: boolean;
};

const SubmitButton: React.FC<SubmitButtonProps> = ({ disabled }) => {
  return (
    <button type="submit" disabled={disabled} className="form-submit">
      Enviar mensaje
    </button>
  );
};

export default SubmitButton;
