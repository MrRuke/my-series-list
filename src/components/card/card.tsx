import ButtonComponent from '../button/button';
import './card.css';
import Card from 'react-bootstrap/Card';

interface CardComponentProps {
  title: string;
  imageSrc?: string;
}

function CardComponent({ title, imageSrc }: CardComponentProps) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22286%22%20height%3D%22180%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20286%20180%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_189c7ae02f7%20text%20%7B%20fill%3A%23999%3Bfont-weight%3Anormal%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A14pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_189c7ae02f7%22%3E%3Crect%20width%3D%22286%22%20height%3D%22180%22%20fill%3D%22%23373940%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%2299.421875%22%20y%3D%2296.3%22%3EImage%20cap%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E" />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <ButtonComponent text='Remove'></ButtonComponent>
      </Card.Body>
    </Card>
  );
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
