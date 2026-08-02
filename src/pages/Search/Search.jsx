import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../../components/MovieCard/MovieCard";
import Loader from "../../components/Loader/Loader";
import { searchMulti } from "../../api/tmdb";
import "../PageGrid.css";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    searchMulti(query)
      .then((data) => setResults(data))
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <div className="page-grid">
      <h1 className="page-grid__heading">
        {query ? `Results for "${query}"` : "Search"}
      </h1>

      {loading && <Loader />}

      {!loading && results.length === 0 && query && (
        <p className="page-grid__empty">No results found for "{query}".</p>
      )}

      <div className="page-grid__grid">
        {results.map((item) => (
          <MovieCard key={`${item.media_type}-${item.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Search;
