import ButtonComponent from '../../components/button/button';
import CardComponent from '../../components/card/card';
import InputComponent from '../../components/input/input';
import SearchInputComponent from '../../components/search-input/search-input';
import './uikit.css';

function UiKit() {
  return (
    <div className="app-uikit">
      <div className="app-uikit__item">
        <SearchInputComponent />
      </div>

      <div className="app-uikit__item">
        <CardComponent title='card title' />
      </div>

      <div className="app-uikit__item">
        <CardComponent title='Nalaollala Nabi' imageSrc='https://doramy.club/wp-content/uploads/2022/10/vysoko-paryashhaya-babochka.jpg' />
      </div>

      <div className="app-uikit__item">
        <div className="app-uikit__item">
          <ButtonComponent text='button component' />
        </div>

        <div className="app-uikit__item">
          <ButtonComponent text='button component' isDisabled />
        </div>
      </div>

      <div className="app-uikit__item">
        <InputComponent placeholder='Input placeholder' type='text'/>
      </div>
    </div>
  );
}

export default UiKit;
