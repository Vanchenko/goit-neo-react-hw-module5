import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { loadCastFilm } from '../../api/api';
import { ColorRing } from 'react-loader-spinner';
import monkey from './monkey_1.png'
import css from './Cast.module.css'
import ErrorMessage from '../ErrorMessage/ErrorMessage';

const Cast = () => {
  const { id } = useParams();
  const [castInfo, setCastInfo] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function addCast() {
    try {
        setIsLoading(true);
        setError(null);
        const resp = await loadCastFilm(id);
        setCastInfo(resp.data.cast);
      } catch(error) {
        console.log(error.message);
        setError(error.message);
      } finally {
        setIsLoading(false);
      };
  } addCast()} , [id]);

  return (
    <>
      {isLoading && <ColorRing/>}
      {error && <ErrorMessage message={error} /> }
      {castInfo.length === 0 && !error && <p className={css.castText}>We don`t have any cast for this movie.</p>}
      {castInfo.length > 0 && <div className={css.castWrapper}>
        {castInfo.map(({ id, name, character, profile_path }) => (
          <li className={css.castProfile} key={id}>
            <img className={css.castProfilePhoto}
              src={
                profile_path
                  ? `https://image.tmdb.org/t/p/w300/${profile_path}`
                  : monkey
              }
              alt="Actor photo"
              width="100px"
              height="150px"
            />
            <p className={css.castText}>{name}</p>
            <p className={css.castText}>Character: {character}</p>
          </li>
        ))}
      </div>}
    </>
  );
};

export default Cast;

