import MovieCard from '../../components/common/card/MovieCard';
import SearchInput from '../../components/common/search-input/SearchInput';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';

import './Main.css';
import useLoadMovies from '../../hooks/useLoadMovies';

function Main() {
  const { movies, isLoading } = useLoadMovies();
  return (
    <>
      <main className='main'>
        <SearchInput />

        <section>
          {isLoading && (
            <div className='main__spinner'>
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          )}

          {!isLoading && (
            <Row xs={2} md={4} className="g-4">
              {movies.map((e) => (
                <Col key={e.id}>
                  <MovieCard movie={e} />
                </Col>
              ))}
            </Row>
          )}
        </section>
      </main>
    </>
  );
}

export default Main;
