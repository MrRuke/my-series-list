import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { MovieModel } from '../../../models/MovieModel';

interface MovieCardProps {
  movie: MovieModel,
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card style={{ width: '19rem' }}>
      <Card.Img variant="top" src={movie.image} />
      
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        
        <Card.Text>
          {movie.description}
        </Card.Text>

        <Button variant="outline-primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
