import './button.css';
import Button from 'react-bootstrap/Button';

interface ButtonComponentProps {
  text: string;
  isDisabled?: boolean;
}

function ButtonComponent({ text, isDisabled = false }: ButtonComponentProps) {
  return (
    <Button variant="primary" disabled={isDisabled}>{text}</Button> 
  );
}

export default ButtonComponent;
