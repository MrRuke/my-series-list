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
import { fetchMovies } from './api/fetch_movies';
import NotFound from './components/common/not-found/NotFound';

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  return (
    <div className="App">
      <Router>
        <Header />

        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
