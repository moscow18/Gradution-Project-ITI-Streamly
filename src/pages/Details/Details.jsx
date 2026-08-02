import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../../components/Loader/Loader";
import MovieRow from "../../components/MovieRow/MovieRow";
import { getDetails, BACKDROP_URL, IMG_URL } from "../../api/tmdb";
import "./Details.css";

function Details() {
  const { mediaType, id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setData(null);
    getDetails(mediaType, id)
      .then(setData)
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [mediaType, id]);

  if (loading) return <Loader />;
  if (!data) return <p className="page-grid__empty">Title not found.</p>;

  const title = data.title || data.name;
  const releaseDate = data.release_date || data.first_air_date;
  const runtime = data.runtime
    ? `${data.runtime} min`
    : data.episode_run_time?.[0]
    ? `${data.episode_run_time[0]} min / ep`
    : null;

  const trailer = data.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  );
  const cast = data.credits?.cast?.slice(0, 8) || [];
  const similar = (data.similar?.results || []).map((s) => ({
    ...s,
    media_type: mediaType,
  }));

  return (
    <div className="details">
      <div
        className="details__banner"
        style={{
          backgroundImage: `linear-gradient(to top, #0b0b0f, transparent 60%), linear-gradient(to right, rgba(11,11,15,0.95) 20%, transparent 75%), url(${BACKDROP_URL}${data.backdrop_path})`,
        }}
      >
        <div className="details__banner-content">
          <h1>{title}</h1>
          <div className="details__meta">
            <span className="details__rating">★ {data.vote_average?.toFixed(1)}</span>
            <span>{releaseDate?.slice(0, 4)}</span>
            {runtime && <span>{runtime}</span>}
            <span>{data.genres?.map((g) => g.name).join(", ")}</span>
          </div>
          <p className="details__overview">{data.overview}</p>

          {trailer && (
            <a
              className="details__trailer-btn"
              href={`https://www.youtube.com/watch?v=${trailer.key}`}
              target="_blank"
              rel="noreferrer"
            >
              ▶ Watch Trailer
            </a>
          )}
        </div>
      </div>

      {trailer && (
        <div className="details__trailer-embed">
          <iframe
            width="100%"
            height="480"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Trailer"
            allowFullScreen
          />
        </div>
      )}

      {cast.length > 0 && (
        <div className="details__cast">
          <h2>Top Cast</h2>
          <div className="details__cast-list">
            {cast.map((actor) => (
              <div className="details__cast-card" key={actor.id}>
                {actor.profile_path ? (
                  <img src={`${IMG_URL}${actor.profile_path}`} alt={actor.name} />
                ) : (
                  <div className="details__cast-placeholder">👤</div>
                )}
                <p>{actor.name}</p>
                <span>{actor.character}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <MovieRow title="More Like This" items={similar} />
    </div>
  );
}

export default Details;
