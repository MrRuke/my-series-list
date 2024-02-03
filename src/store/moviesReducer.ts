import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MovieModel } from '../models/MovieModel';
import { fetchMovies } from '../api/fetch_movies';
import { v4 as uuidv4 } from 'uuid';
import { MovieModelNoId } from '../models/MovieModelNoId';

interface MoviesState {
  movies: MovieModel[];
  isLoading: boolean;
}

const initialState: MoviesState = {
  movies: [],
  isLoading: false
};

export const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    addMovie: (state, action: PayloadAction<MovieModelNoId>) => {
      state.movies.push({
        ...action.payload,
        createdDate: new Date().toISOString(),
        id: uuidv4(),
      });
    },
    removeMovie: (state, action: PayloadAction<string>) => {
      state.movies = state.movies.filter(movie => movie.id !== action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.movies = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { addMovie, removeMovie } = moviesSlice.actions;

export default moviesSlice.reducer;
