import { MovieModel } from '../../models/MovieModel';

interface MovieDetailsProps {
  movie: MovieModel;
}

function MovieDetails({ movie }: MovieDetailsProps) {
  return (
    <div>
      {movie.title}
    </div>
  )
}

export default MovieDetails;
