import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>
        STREAM<span>LY</span> — Graduation Project. Data powered by{" "}
        <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">
          TMDB
        </a>
        .
      </p>
      <p className="footer__disclaimer">
        This is a non-commercial educational project. Not affiliated with Netflix.
      </p>
    </footer>
  );
}

export default Footer;
