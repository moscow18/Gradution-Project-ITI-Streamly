import { useNavigate } from "react-router-dom";
import { BACKDROP_URL } from "../../api/tmdb";
import "./Hero.css";

function Hero({ item }) {
  const navigate = useNavigate();

  if (!item) return null;

  const title = item.title || item.name;
  const mediaType = item.media_type || (item.first_air_date ? "tv" : "movie");
  const overview =
    item.overview?.length > 220 ? item.overview.slice(0, 220) + "..." : item.overview;

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(to top, #0b0b0f 5%, transparent 60%), linear-gradient(to right, rgba(11,11,15,0.9) 20%, transparent 70%), url(${BACKDROP_URL}${item.backdrop_path})`,
      }}
    >
      <div className="hero__content">
        <h1 className="hero__title">{title}</h1>
        <div className="hero__meta">
          <span className="hero__rating">★ {item.vote_average?.toFixed(1)}</span>
          <span>{(item.release_date || item.first_air_date || "").slice(0, 4)}</span>
        </div>
        <p className="hero__overview">{overview}</p>
        <div className="hero__buttons">
          <button
            className="hero__btn hero__btn--play"
            onClick={() => navigate(`/details/${mediaType}/${item.id}`)}
          >
            ▶ Play
          </button>
          <button
            className="hero__btn hero__btn--info"
            onClick={() => navigate(`/details/${mediaType}/${item.id}`)}
          >
            ⓘ More Info
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
