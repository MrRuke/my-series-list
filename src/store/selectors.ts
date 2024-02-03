import { TypedUseSelectorHook, useSelector as rawUseSelector } from 'react-redux';
import { RootState } from "./store";

const useSelector: TypedUseSelectorHook<RootState> = rawUseSelector;

export const useSelectorMovies = () => useSelector((state) => state.movies.movies);
export const useSelectorIsLoading = () => useSelector((state) => state.movies.isLoading);
export const useSelectorMovieById = (id: string) => useSelector(
  (state) => state.movies.movies.find(item => item.id === id),
);

