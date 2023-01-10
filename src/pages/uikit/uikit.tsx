import { useCallback, useState } from 'react';
import ButtonComponent from '../../components/button/button';
import CardComponent from '../../components/card/card';
import InputComponent from '../../components/input/input';
import SearchInputComponent from '../../components/search-input/search-input';
import './uikit.css';

function UiKit() {
  const [cardTitle, setCardTitle] = useState<string>('card title');
  const cardTitleCallback = useCallback((value: string) => {
    setCardTitle(value);
  }, []);
  const [cardImage, setCardImage] = useState<string>('');
  const cardImageCallback = useCallback((value: string) => {
    setCardImage(value);
  }, []);
  const [buttonText, setButtonText] = useState<string>('button component');
  const buttonTextCallback = useCallback((value: string) => {
    setButtonText(value);
  }, []);
  const [buttonDisabled, setButtonDisabled] = useState<boolean>(false);
  const buttonDisabledCallback = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setButtonDisabled((event.target as HTMLInputElement).checked);
  }, []);

  return (
    <div className="app-uikit">
      <div className="app-uikit__demo-wrapper">
        <div className='app-uikit__demo-item'>
          <SearchInputComponent />
        </div>
      </div>

      <div className="app-uikit__demo-wrapper">
        <div className='app-uikit__demo-item'>
          <CardComponent title={cardTitle} imageSrc={cardImage} />
        </div>

        <div className='app-uikit__demo-controls'>
          <div className='app-uikit__demo-control'>
            <span>Card title</span>
            <InputComponent placeholder='Type card title' type='text' value={cardTitle} onChange={cardTitleCallback} />
          </div>

          <div className='app-uikit__demo-control'>
            <span>Card image link</span>
            <InputComponent placeholder='Type card image link' type='text' value={cardImage} onChange={cardImageCallback} />
          </div>
        </div>
      </div>

      <div className="app-uikit__demo-wrapper">
        <div className='app-uikit__demo-item'>
          <ButtonComponent text={buttonText} isDisabled={buttonDisabled} />
        </div>

        <div className='app-uikit__demo-controls'>
          <div className='app-uikit__demo-control'>
            <span>Button text</span>
            <InputComponent placeholder='Type button text' type='text' value={buttonText} onChange={buttonTextCallback} />
          </div>

          <div className='app-uikit__demo-control'>
            <label>
              <input type="checkbox" checked={buttonDisabled} onChange={buttonDisabledCallback} />
              <span>Is disabled</span>
            </label>
          </div>
        </div>
      </div>

      <div className="app-uikit__demo-wrapper">
        <div className='app-uikit__demo-item'>
          <InputComponent placeholder='Input placeholder' type='text' />
        </div>

        <div className='app-uikit__demo-controls'>
          <div className='app-uikit__demo-control'>
            <InputComponent placeholder='Input placeholder' type='text' />
          </div>

          <div className='app-uikit__demo-control'>
            <InputComponent placeholder='Input placeholder' type='text' />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UiKit;
