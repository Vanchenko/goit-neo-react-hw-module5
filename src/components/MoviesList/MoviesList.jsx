import { Link, useLocation } from 'react-router-dom';
import css from './MoviesList.module.css'

const MoviesList = ({ movies }) => {
  const location = useLocation();
  return (
    <ul className={css.wrapper}>
      {movies.map(({ id, title, release_date }) => (
        <li className={css.linkWrapper} key={id}>
          <Link to={`/movies/${id}`} state={{ from: location }}>
            <h3 className={css.moviesTitle}>{title} ({release_date})</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default MoviesList;
