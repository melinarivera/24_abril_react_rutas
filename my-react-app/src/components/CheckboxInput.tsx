import React from 'react';

type CheckboxInputProps = {
  label: string;
  name: string;
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const CheckboxInput: React.FC<CheckboxInputProps> = ({ label, name, checked, onChange }) => {
  return (
    <label className="form-checkbox">
      <input type="checkbox" name={name} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
};

export default CheckboxInput;
