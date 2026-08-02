import { useEffect, useState } from "react";
import MovieCard from "../../components/MovieCard/MovieCard";
import Loader from "../../components/Loader/Loader";
import { getAnimeSeries, getAnimeMovies } from "../../api/tmdb";
import "../PageGrid.css";

function Anime() {
  const [anime, setAnime] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([getAnimeSeries(page), getAnimeMovies(page)])
      .then(([series, movies]) => {
        const combined = [
          ...series.map((s) => ({ ...s, media_type: "tv" })),
          ...movies.map((m) => ({ ...m, media_type: "movie" })),
        ].sort((a, b) => b.popularity - a.popularity);

        setAnime((prev) => (page === 1 ? combined : [...prev, ...combined]));
      })
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="page-grid">
      <h1 className="page-grid__heading">Anime</h1>

      <div className="page-grid__grid">
        {anime.map((item) => (
          <MovieCard key={`${item.media_type}-${item.id}`} item={item} />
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

export default Anime;
