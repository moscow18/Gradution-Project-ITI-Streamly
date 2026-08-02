import { useEffect, useState } from "react";
import MovieCard from "../../components/MovieCard/MovieCard";
import Loader from "../../components/Loader/Loader";
import { getPopularSeries } from "../../api/tmdb";
import "../PageGrid.css";

function Series() {
  const [series, setSeries] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getPopularSeries(page)
      .then((data) => setSeries((prev) => (page === 1 ? data : [...prev, ...data])))
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="page-grid">
      <h1 className="page-grid__heading">Series</h1>

      <div className="page-grid__grid">
        {series.map((item) => (
          <MovieCard key={item.id} item={{ ...item, media_type: "tv" }} />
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

export default Series;
