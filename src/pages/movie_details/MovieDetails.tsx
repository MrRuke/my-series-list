import { useParams } from 'react-router-dom';
import { useSelectorMovieById } from '../../store/selectors';
import NotFound from '../../components/common/not-found/NotFound';


function MovieDetails() {
  let { id } = useParams();
  const movie = useSelectorMovieById(id!);

  if (!movie) {
    return <NotFound />
  }

  return (
    <div>
      {movie.title}
    </div>
  )
}

export default MovieDetails;
