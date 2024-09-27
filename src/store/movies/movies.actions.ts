import { ThunkAction } from "redux-thunk";
import { getMovies, markMovieAsFavorite } from "../../api/api";
import { likeMovie, setMovies } from "./movies.reducer";
import { UnknownAction } from "@reduxjs/toolkit";

export const markMovieAsFavoriteThunk =
  (id: string): ThunkAction<void, any, unknown, UnknownAction> =>
  async (dispatch) => {
    try {
      await markMovieAsFavorite(id);
      dispatch(likeMovie(id));
    } catch (error) {
      console.error("Failed to like movie:", error);
    }
  };

export const getMoviesThunk =
  (): ThunkAction<void, any, unknown, UnknownAction> => async (dispatch) => {
    try {
      const movies = await getMovies();
      dispatch(setMovies(movies));
    } catch (error) {
      console.error("Failed to get movies:", error);
    }
  };
