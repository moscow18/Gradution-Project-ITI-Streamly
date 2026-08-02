import { useRef } from "react";
import MovieCard from "../MovieCard/MovieCard";
import "./MovieRow.css";

function MovieRow({ title, items }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (!rowRef.current) return;
    const { current } = rowRef;
    const scrollAmount = current.offsetWidth * 0.8;
    current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="movie-row">
      <h2 className="movie-row__title">{title}</h2>

      <div className="movie-row__wrapper">
        <button className="movie-row__arrow movie-row__arrow--left" onClick={() => scroll("left")}>
          ‹
        </button>

        <div className="movie-row__track" ref={rowRef}>
          {items.map((item) => (
            <MovieCard key={`${item.id}-${item.media_type || ""}`} item={item} />
          ))}
        </div>

        <button className="movie-row__arrow movie-row__arrow--right" onClick={() => scroll("right")}>
          ›
        </button>
      </div>
    </div>
  );
}

export default MovieRow;
