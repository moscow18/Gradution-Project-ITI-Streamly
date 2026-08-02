import { useEffect, useState } from "react";
import MovieCard from "../../components/MovieCard/MovieCard";
import Loader from "../../components/Loader/Loader";
import { getPopularMovies } from "../../api/tmdb";
import "../PageGrid.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getPopularMovies(page)
      .then((data) => setMovies((prev) => (page === 1 ? data : [...prev, ...data])))
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="page-grid">
      <h1 className="page-grid__heading">Movies</h1>

      <div className="page-grid__grid">
        {movies.map((item) => (
          <MovieCard key={item.id} item={{ ...item, media_type: "movie" }} />
        ))}
      </div>

      {loading && <Loader />}

      {!loading && (
        <button className="page-grid__loadmore" onClick={() => setPage((p) => p + 1)}>
          Load More
        </button>
      )}
    </div>
  );
}

export default Movies;
