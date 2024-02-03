import { createAsyncThunk } from '@reduxjs/toolkit';
import { MovieModel } from '../models/MovieModel';
import { MOVIES_MOCKS } from '../mocks/movies-mocks';

export const fetchMovies = createAsyncThunk<MovieModel[]>(
  'movies/fetchMovies',
  async () => {
    const response = await new Promise<MovieModel[]>((resolve) => {
      setTimeout(() => {
        resolve(MOVIES_MOCKS);
      }, 500);
    });

    return response;
  }
);