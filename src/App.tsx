import './App.css';
import Footer from './components/common/footer/Footer';
import Header from './components/common/header/Header';
import Main from './pages/main/Main';
import { HashRouter as Router, Route, Routes } from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react';
import MovieDetails from './pages/movie_details/MovieDetails';
import { useDispatch } from 'react-redux';
import { AppDispatch } from './store/store';
import { fetchMovies, fetchMoviesOriginal } from './api/fetch_movies';
import NotFound from './components/common/not-found/NotFound';
import { addMovie, setMovies } from './store/moviesReducer';

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // dispatch(fetchMovies());
  }, [dispatch]);

  useEffect(() => {
    fetchMoviesOriginal.then(res => {
      if(res) {
        dispatch(setMovies(res));
      }
      // res?.map(item => {
      //   dispatch(addMovie(item));
      // })
    })
  }, [dispatch]);

  return (
    <div className="App d-flex flex-column p-2 m-auto min-vh-100">
      <Router>
        <Header />

        <main className='mt-4 mb-4'>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
