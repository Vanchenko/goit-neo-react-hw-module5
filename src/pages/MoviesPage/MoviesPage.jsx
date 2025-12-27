import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { loadSearchFilm } from '../../api/api';
import { ToastContainer, Zoom, toast } from 'react-toastify';
import Searchbar from '../../components/Searchbar/Searchbar';
import MoviesList from '../../components/MoviesList/MoviesList';
import css from './MoviesPage.module.css'
import LoaderRing from '../../components/LoaderRing/LoaderRing';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

const MoviesPage = () => {
  const [searchWord, setSearchWord] = useState('');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('searchWord') ?? '';

  useEffect(() => {
    async function addMovies() {
      if (!searchQuery) { setIsLoading(false)
        return }
      try {
        setIsLoading(true);
        setError(null);
        const resp = await loadSearchFilm(searchQuery);
        if (resp.data.results.length === 0) { setError("Sorry. There are no movies ... 😭") }
        setMovies(resp.data.results);
      } catch (error) {
        console.log(error.message);
        setError("Oops! Something went wrong! Try reloading the page!");
      } finally {
        setIsLoading(false);
      }
    }
    addMovies();
  }, [searchQuery]);

  const onChange = evt => {
      if (evt.target.value === '') {setSearchParams({});}
      setSearchWord(evt.target.value);
  };
  
  const onSubmit = evt => {
    evt.preventDefault();
    if (searchWord.trim() === '') {
      return toast.warn('Please enter key words for search movie', { icon: false });
    }
    setSearchParams({ searchWord });
    setSearchWord('');
  };

  return (
    <div className={css.wrapperMovies}>
      <Searchbar
        value={searchWord}
        onChange={onChange}
        SearchOnSubmit={onSubmit}
      />
      <ToastContainer
        autoClose={1500}
        transition={Zoom}
        theme="colored"
        style={{ top: '1px' }}
      />
      {isLoading && <LoaderRing/>}
      {movies.length > 0 && <MoviesList movies={movies} />}
      {error && <ErrorMessage message={error}/>}
    </div>
  );
};

export default MoviesPage;