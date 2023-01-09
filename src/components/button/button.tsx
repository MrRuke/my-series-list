import './button.css';

interface ButtonComponentProps {
  text: string;
  isDisabled?: boolean;
}

function ButtonComponent({ text, isDisabled = false }: ButtonComponentProps) {
 return (
  <div className='button'>
    <button type='button' className='button__element' disabled={isDisabled}>
      {text}
    </button>
  </div>
  );
}

export default ButtonComponent;
