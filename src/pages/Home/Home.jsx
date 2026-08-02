import { useEffect, useState } from "react";
import Hero from "../../components/Hero/Hero";
import MovieRow from "../../components/MovieRow/MovieRow";
import Loader from "../../components/Loader/Loader";
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getActionMovies,
  getComedyMovies,
  getHorrorMovies,
  getTrendingSeries,
  getPopularSeries,
  getTopRatedSeries,
  getAnimeSeries,
  getAnimeMovies,
} from "../../api/tmdb";

function Home() {
  const [loading, setLoading] = useState(true);
  const [heroItem, setHeroItem] = useState(null);
  const [rows, setRows] = useState({});

  useEffect(() => {
    let mounted = true;

    async function loadAll() {
      try {
        const [
          trendingMovies,
          popularMovies,
          topRatedMovies,
          actionMovies,
          comedyMovies,
          horrorMovies,
          trendingSeries,
          popularSeries,
          topRatedSeries,
          animeSeries,
          animeMovies,
        ] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getActionMovies(),
          getComedyMovies(),
          getHorrorMovies(),
          getTrendingSeries(),
          getPopularSeries(),
          getTopRatedSeries(),
          getAnimeSeries(),
          getAnimeMovies(),
        ]);

        if (!mounted) return;

        const heroPool = trendingMovies.filter((m) => m.backdrop_path);
        const randomHero = heroPool[Math.floor(Math.random() * heroPool.length)];
        setHeroItem(randomHero);

        setRows({
          "Trending Now": trendingMovies,
          "Popular Movies": popularMovies,
          "Top Rated Movies": topRatedMovies,
          "Trending Series": trendingSeries,
          "Popular Series": popularSeries,
          "Top Rated Series": topRatedSeries,
          "Anime Series": animeSeries,
          "Anime Movies": animeMovies,
          Action: actionMovies,
          Comedy: comedyMovies,
          Horror: horrorMovies,
        });
      } catch (err) {
        console.error("Failed to load home data", err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadAll();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="home">
      <Hero item={heroItem} />
      <div className="home__rows">
        {Object.entries(rows).map(([title, items]) => (
          <MovieRow key={title} title={title} items={items} />
        ))}
      </div>
    </div>
  );
}

export default Home;
