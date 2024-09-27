import { MovieModel } from "../models/MovieModel";
import { API_ACCOUNT_ID, API_KEY } from "./config";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

export const fetchMovies = fetch(
  "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc",
  options
)
  .then((response) => response.json() as Promise<Model>)
  .then((response) => {
    console.log(response);
    return response.results.map((item) => {
      return {
        id: item.id.toString(),
        title: item.title,
        image: `http://image.tmdb.org/t/p/w500/${item.backdrop_path}`,
        fullImage: `http://image.tmdb.org/t/p/w500/${item.poster_path}`,
        createdDate: item.release_date ?? new Date().toISOString(),
        description: item.overview,
      } as MovieModel;
    });
  })
  .catch((err) => console.error(err));

const options2 = {
  method: "POST",
  headers: {
    accept: "application/json",
    "content-type": "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};
export const fetchLikeMovie = (id: string) =>
  fetch(`https://api.themoviedb.org/3/account/${API_ACCOUNT_ID}/favorite`, {
    ...options2,
    body: JSON.stringify({ media_type: "movie", media_id: id, favorite: true }),
  })
    .then((response) => response.json())
    .then((response) => console.log(response))
    .catch((err) => console.error(err));

export interface Model {
  results: Result[];
}

export interface Result {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  release_date: string;
  overview: string;
}
