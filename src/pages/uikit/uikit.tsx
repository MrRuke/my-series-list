import ButtonComponent from '../../components/button/button';
import CardComponent from '../../components/card/card';
import SearchInputComponent from '../../components/search-input/search-input';
import './uikit.css';

function UiKit() {
  return (
    <div className="app-uikit">
      <div className="app-uikit__item">
        <SearchInputComponent />
      </div>

      <div className="app-uikit__item">
        <CardComponent />
      </div>

      <div className="app-uikit__item">
        <div className="app-uikit__item">
          <ButtonComponent text='button component' />
        </div>

        <div className="app-uikit__item">
          <ButtonComponent text='disabled button component' isDisabled />
        </div>
      </div>
    </div>
  );
}

export default UiKit;
