import './App.css';
import Footer from './components/common/footer/Footer';
import Header from './components/common/header/Header';
import Main from './pages/main/Main';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css';
import { useCallback, useState } from 'react';
import { MovieModel } from './models/MovieModel';
import MovieDetails from './pages/movie_details/MovieDetails';
import { useSelector } from './hooks/useSelector';
import { useDispatch } from 'react-redux';
import { decrement, increment } from './store/counterReducer';


function App() {
  const [openedMovie, setOpenedMovie] = useState<MovieModel | null>(null);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const NotFound = () => <div>404 Not found</div>;

  const handleOpenMovie = useCallback((movie: MovieModel) => {
    setOpenedMovie(movie);
  }, []);

  return (
    <div className="App">
      <Router>
        <Header />

        счетч {count}
        <button onClick={() => dispatch(increment())}>Увеличить</button>
      <button onClick={() => dispatch(decrement())}>Уменьшить</button>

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
