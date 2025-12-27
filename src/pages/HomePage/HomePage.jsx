import { useEffect, useState } from 'react';
import { loadTrendFilms } from '../../api/api';
import MoviesList from '../../components/MoviesList/MoviesList';
import LoaderRing from '../../components/LoaderRing/LoaderRing';
import css from './HomePage.module.css'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

const HomePage = () => {
  const [trendmovies, setTrendMovies] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function trendFilms() {
    try {
      setIsLoading(true);
      setError(null);
      const resp = await loadTrendFilms();
        setTrendMovies(resp.results);
    } catch (error) {
        console.log(error.message);
        setError(error.message)
    } finally { 
      setIsLoading(false); 
    }
  } trendFilms()}, []);

  return (
    <div className={css.wrapperHome}>
      {isLoading && <LoaderRing/>}
      {trendmovies.length > 0 && <MoviesList movies={trendmovies} />}
      {error && <ErrorMessage message={error}/>}
    </div>
  );
};

export default HomePage;
