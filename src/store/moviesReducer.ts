import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MovieModel } from "../models/MovieModel";
import { fetchMovies } from "../api/fetch_movies";
import { v4 as uuidv4 } from "uuid";
import { MovieModelNoId } from "../models/MovieModelNoId";

interface MoviesState {
  movies: MovieModel[];
  isLoading: boolean;
}

const initialState: MoviesState = {
  movies: [],
  isLoading: false,
};

export const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    addMovie: (state, action: PayloadAction<MovieModelNoId>) => {
      state.movies.push({
        ...action.payload,
        createdDate: new Date().toISOString(),
        id: uuidv4(),
      });
    },
    setMovies: (state, action: PayloadAction<MovieModel[]>) => {
      state.movies = action.payload;
    },
    removeMovie: (state, action: PayloadAction<string>) => {
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload
      );
    },
    likeMovie: (state, action: PayloadAction<string>) => {
      const index = state.movies.findIndex(item => item.id === action.payload);
      const item = state.movies[index];
      if (item) {
        item.isLiked = !item.isLiked;
      }
    },
  },
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(fetchMovies.pending, (state) => {
  //       state.isLoading = true;
  //     })
  //     .addCase(fetchMovies.fulfilled, (state, action) => {
  //       state.movies = action.payload;
  //       state.isLoading = false;
  //     })
  //     .addCase(fetchMovies.rejected, (state) => {
  //       state.isLoading = false;
  //     });
  // },
});

export const { addMovie, removeMovie, setMovies, likeMovie } = moviesSlice.actions;

export default moviesSlice.reducer;
