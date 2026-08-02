import { useNavigate } from "react-router-dom";
import { IMG_URL } from "../../api/tmdb";
import "./MovieCard.css";

function MovieCard({ item }) {
  const navigate = useNavigate();
  const title = item.title || item.name;
  const mediaType = item.media_type || (item.first_air_date ? "tv" : "movie");
  const poster = item.poster_path;

  if (!poster) return null;

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/details/${mediaType}/${item.id}`)}
    >
      <img src={`${IMG_URL}${poster}`} alt={title} loading="lazy" />
      <div className="movie-card__overlay">
        <p className="movie-card__title">{title}</p>
        <span className="movie-card__rating">★ {item.vote_average?.toFixed(1)}</span>
      </div>
    </div>
  );
}

export default MovieCard;
