import ButtonComponent from '../button/button';
import './card.css';

function CardComponent() {
 return (
  <div className='app-card'>
    <div className='app-card__image'>
    </div>

    <div className='app-card__information'>
      <div className='app-card__title'>
        title
      </div>
      
      <div className='app-card__counter'>
        1 / 200
      </div>
    </div>

    <div className='app-card__controls'>
      <ButtonComponent text='remove it'/>
    </div>
  </div>
  );
}

export default CardComponent;
