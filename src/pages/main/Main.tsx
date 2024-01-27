import MovieCard from '../../components/common/card/MovieCard';
import SearchInput from '../../components/common/search-input/SearchInput';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import { v4 as uuidv4 } from 'uuid';

import './Main.css';
import useLoadMovies from '../../hooks/useLoadMovies';
import { useCallback, useEffect, useState } from 'react';
import { MovieModel } from '../../models/MovieModel';
import CardCreateFormDialog from '../../components/card_create_form_dialog/CardCreateFormDialog';
import Button from 'react-bootstrap/esm/Button';

function Main() {
  const { movies, isLoading, setMovies } = useLoadMovies();
  const [visibleMovies, setVisibleMovies] = useState(movies);
  const [isShowAddCardDialog, setIsShowAddCardDialog] = useState(false);

  useEffect(() => {
    setVisibleMovies(movies);
  }, [movies]);

  const handleSearch = useCallback((searchQuery: string) => {
    setVisibleMovies(movies.filter(item => item.title.toLowerCase().includes(searchQuery)));
  }, [movies, setVisibleMovies]);

  const handleCreateCard = useCallback((values: Omit<MovieModel, 'id'>) => {
    setVisibleMovies((prev) => {
      return [{
        id: uuidv4(),
        ...values,
      }, ...prev];
    })

    setIsShowAddCardDialog((prev) => !prev);
  }, []);

  const handleDeleteCard = useCallback((id: string) => {
    setMovies((prev) => prev.filter(item => item.id !== id));
  }, [setMovies]);

  const handleToggleCreateDialog = useCallback(() => {
    setIsShowAddCardDialog((prev) => !prev);
  }, []);

  return (
    <>
      <main className='main'>
        {isShowAddCardDialog && (
          <CardCreateFormDialog
            onChange={handleCreateCard}
            onClose={handleToggleCreateDialog}
          />
        )}

        <SearchInput
          onChange={handleSearch}
        />

        <Button
          type='button'
          variant='outline-primary'
          onClick={() => handleToggleCreateDialog()}
          className='mb-3'
        >
          + Add new item
        </Button>

        <section>
          {isLoading && (
            <div className='main__spinner'>
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          )}

          {!isLoading && (
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
              {visibleMovies.map((e) => (
                <Col key={e.id}>
                  <MovieCard movie={e} onDelete={handleDeleteCard} />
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
