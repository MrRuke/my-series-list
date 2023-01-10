import { HTMLInputTypeAttribute } from 'react';
import './input.css';

interface InputComponentProps {
  type: HTMLInputTypeAttribute;
  placeholder: string;
}

function InputComponent({type, placeholder}: InputComponentProps) {
 return (
  <input
   type={type}
   placeholder={placeholder}
   className="app-search-input__component" />
 );
}

export default InputComponent;
