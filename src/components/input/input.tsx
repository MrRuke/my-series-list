import { HTMLInputTypeAttribute, useCallback } from 'react';
import './input.css';

interface InputComponentProps {
  type: HTMLInputTypeAttribute;
  placeholder: string;
  value?: string;
  onChange?: (value: string) => void;
}

function InputComponent({type, placeholder, value, onChange }: InputComponentProps) {
  const onChangeCallback = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange((event.target as HTMLInputElement).value ?? '');
    }
  }, [onChange]);
 return (
  <input
   type={type}
   placeholder={placeholder}
   value={value}
   onChange={onChangeCallback}
   className="app-search-input__component" />
 );
}

export default InputComponent;
