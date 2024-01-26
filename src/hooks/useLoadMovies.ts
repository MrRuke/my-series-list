import { useEffect, useState } from "react";
import { MovieModel } from "../models/MovieModel";
import { MOVIES_MOCKS } from "../mocks/movies-mocks";

const useLoadMovies = () => {
  const [movies, setMovies] = useState<MovieModel[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);

    setTimeout(()=>{
      setMovies(MOVIES_MOCKS);
      setIsLoading(false);
     }, 500)
  }, []);

  return {
    movies,
    isLoading,
    setMovies,
  }
}

export default useLoadMovies;