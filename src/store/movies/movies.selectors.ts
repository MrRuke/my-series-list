import { TypedUseSelectorHook, useSelector as rawUseSelector } from 'react-redux';
import { RootState } from "../store";
import { useMemo } from 'react';

const useSelector: TypedUseSelectorHook<RootState> = rawUseSelector;

export const useSelectorMovies = () => {
  const movies = useSelector((state) => state.movies.movies);
  return useMemo(() => 
    [...movies].sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()), 
    [movies]
  );
};
export const useSelectorIsLoading = () => useSelector((state) => state.movies.isLoading);
export const useSelectorMovieById = (id: string) => useSelector(
  (state) => state.movies.movies.find(item => item.id === id),
);

