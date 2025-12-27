import css from './Backlink.module.css';
import { Link } from 'react-router-dom';

const BackLink = ({ to, children }) => {
    return (
        <Link className={css.backLink} to={to}>
            <p>back</p>
            {children}
        </Link>
    )
};

export default BackLink;