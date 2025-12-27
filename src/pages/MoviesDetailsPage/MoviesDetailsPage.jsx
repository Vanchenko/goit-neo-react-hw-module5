import { useParams, Outlet, useLocation, NavLink} from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { loadDetailFilm } from "../../api/api";
import css from './MoviesDetailsPage.module.css'
import BackLink from "../../components/Backlink/Backlink";
import LoaderRing from "../../components/LoaderRing/LoaderRing";
import clsx from 'clsx';
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";

const buildLinkClass = ({ isActive }) => {
  return clsx(css.linksMoviesDetail, isActive && css.active);
};

const MoviesDetailsPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const backLinkHref = useRef(location.state?.from ?? '/movies');
  const [movieInfo, setMovieInfo] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    async function moviesDetails() {
    try {
    setIsLoading(true);
    setError(null);
    const resp = await loadDetailFilm(id)
        setMovieInfo(resp);  
    } catch (error) {
        console.log(error.message);
        setError(error.message)
    } finally {
      setIsLoading(false); 
    };
  } moviesDetails()}, [id]);
   
  return (
    <>
      {isLoading && <LoaderRing/>}
      <BackLink to={backLinkHref.current}>GO BACK</BackLink>
      {error && <ErrorMessage message={error} /> }
      {movieInfo && <>
      <div className={css.moviesCard}>
        <img
          src={`https://image.tmdb.org/t/p/w300/${movieInfo.poster_path}`}
          alt=""
        />
        <div className={css.moviesInfo}>
          <h2 className={css.moviesTitle}>{movieInfo.title}</h2>
          <p className={css.textMoviesDet}>User Score: {Math.round(movieInfo.popularity)} points</p>
          <h4 className={css.subtitleMovies}>Overview</h4>
          <p className={css.textMoviesDet}>{movieInfo.overview}</p>
          {movieInfo.overview === '' && (
            <p>We don`t have any overview for this movie.</p>
          )}
          <h4 className={css.subtitleMovies}>Genres</h4>
          <p className={css.textMoviesDet}>{movieInfo.genres.map(elem => elem.name + ' ').join('')}</p>
        </div>
      </div> 
      <h4>Additional information</h4>
      <ul>
        <li className={css.listLinks}>
          <NavLink className={buildLinkClass} to="cast" state={{ from: location.state?.from ?? '/movies' }}>
            Cast
          </NavLink>
        </li>
        <li className={css.listLinks}>
          <NavLink className={buildLinkClass} to="reviews" state={{ from: location.state?.from ?? '/movies' }}>
            Reviews
          </NavLink>
        </li>
      </ul>
      <Outlet /></>}
    </>
  );
};

export default MoviesDetailsPage;

