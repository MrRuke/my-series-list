import ButtonComponent from '../button/button';
import './card.css';

interface CardComponentProps {
  title: string;
  imageSrc?: string;
}

function CardComponent({ title, imageSrc }: CardComponentProps) {
  return (
    <div className='app-card'>
      {imageSrc ? (
        <img src={imageSrc} alt="" className='app-card__image' />
      ) : null}

      {!imageSrc ? (
        <div className='app-card__image app-card__image-not-allowed'>
          <span>Not allowed</span>
        </div>
      ) : null}


      <div className='app-card__information'>
        <div className='app-card__title'>
          {title}
        </div>

        <div className='app-card__counter'>
          1 / 200
        </div>
      </div>

      <div className='app-card__controls'>
        <ButtonComponent text='remove it' />
      </div>
    </div>
  );
}

export default CardComponent;
