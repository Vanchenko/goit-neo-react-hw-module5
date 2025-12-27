import { useLocation, Link } from 'react-router-dom';
import css from './NotfoundPage.module.css';

const NotFoundPage = () => {
    const location = useLocation();
  return (
    <>
      <Link className={css.notfoundLink} to="/" state={{ from: location.state?.from ?? '*' }}>
        No such page exists! Go Home!
      </Link>
    </>
  );
};

export default NotFoundPage;
