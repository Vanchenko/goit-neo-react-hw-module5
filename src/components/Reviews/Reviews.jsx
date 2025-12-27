import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { loadReviewsFilm } from '../../api/api';
import LoaderRing from '../LoaderRing/LoaderRing';
import css from './Reviews.module.css';
import ErrorMessage from '../ErrorMessage/ErrorMessage';

const Reviews = () => {
  const { id } = useParams();
  const [reviewInfo, setReviewInfo] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);


  useEffect(() => {
    async function addReviews() {
    try {
        setIsLoading(true);
        setError(null);
        const resp = await loadReviewsFilm(id);
        setReviewInfo(resp.data.results);
      } catch(error) {
        console.log(error.message);
        setError(error.message);
      } finally {
        setIsLoading(false);
      };
  } addReviews()}, [id]);

  return (
    <>
      {isLoading && <LoaderRing/>}
      {error && <ErrorMessage message={error} /> }
      {reviewInfo.length === 0 && !error && <p className={css.textReviews}>We don`t have any reviews for this movie.</p>}      
      {reviewInfo.length > 0 && <ul>
        {reviewInfo.map(({ id, author, content }) => (
          <li className={css.textReviewsList} key={id}>
            <h3 className={css.titleReviews}>{author}</h3>
            <p className={css.textReviews}>{content}</p>
          </li>
        ))}
      </ul>}
    </>
  );
};

export default Reviews;
