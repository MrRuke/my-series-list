import { HTMLInputTypeAttribute, useCallback } from 'react';
import './input.css';
import Form from 'react-bootstrap/Form';

interface InputComponentProps {
  type: HTMLInputTypeAttribute;
  placeholder: string;
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
}

function InputComponent({type, placeholder, value, label, onChange }: InputComponentProps) {
  const onChangeCallback = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange((event.target as HTMLInputElement).value ?? '');
    }
  }, [onChange]);
  return (
    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
      <Form.Label>{label}</Form.Label>
        <Form.Control type={type} value={value} placeholder={placeholder} onChange={onChangeCallback}/>
      </Form.Group>
  )
}

export default InputComponent;
