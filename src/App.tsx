import './App.css';
import Footer from './components/common/footer/Footer';
import Header from './components/common/header/Header';
import Main from './pages/main/Main';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css';
import { useCallback, useEffect, useState } from 'react';
import { MovieModel } from './models/MovieModel';
import MovieDetails from './pages/movie_details/MovieDetails';
import { useDispatch } from 'react-redux';
import { AppDispatch } from './store/store';
import { fetchMovies } from './api/fetch_movies';

const baseName = process.env.PUBLIC_URL;

function App() {
  const [openedMovie, setOpenedMovie] = useState<MovieModel | null>(null);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const NotFound = () => <div>404 Not found</div>;

  const handleOpenMovie = useCallback((movie: MovieModel) => {
    setOpenedMovie(movie);
  }, []);

  return (
    <div className="App">
      <Router basename={baseName}>
        <Header />

        <Routes>
          <Route path="/" element={<Main onOpenMovie={handleOpenMovie}/>} />
          {openedMovie && (<Route path="/movie" element={<MovieDetails movie={openedMovie} />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
