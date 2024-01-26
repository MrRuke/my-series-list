import { HTMLInputTypeAttribute, useCallback, useDeferredValue, useEffect, useState } from 'react';
import './input.css';
import Form from 'react-bootstrap/Form';

interface InputComponentProps {
  type: HTMLInputTypeAttribute;
  placeholder: string;
  label?: string;
  onChange?: (value: string) => void;
}

function InputComponent({ type, placeholder, label, onChange }: InputComponentProps) {
  const [inputValue, setInputValue] = useState('');
  const deferredInputValue = useDeferredValue(inputValue);

  useEffect(() => {
    onChange && onChange(deferredInputValue.toLowerCase());
  }, [deferredInputValue, onChange]);

  const onChangeCallback = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue((event.target as HTMLInputElement).value ?? '');
  }, []);

  return (
    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
      <Form.Label>{label}</Form.Label>
      <Form.Control type={type} value={inputValue} placeholder={placeholder} onChange={onChangeCallback} />
    </Form.Group>
  )
}

export default InputComponent;
