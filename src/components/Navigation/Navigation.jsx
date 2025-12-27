import { Suspense } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import clsx from 'clsx';
import css from './Navigation.module.css'

const buildLink = ({ isActive }) => {
  return clsx(css.link, isActive && css.active);
};

const Navigation = () => {
  return (
    <div className={css.container}>
      <header className={css.header}>
        <nav className={css.nav}>
          <NavLink className={buildLink} to="/">Home</NavLink>
          <NavLink className={buildLink} to="/movies">Movies</NavLink>
        </nav>
      </header>
      <Suspense fallback={<div>Loading page...</div>}>
        <Outlet />
      </Suspense>
    </div>
  );
};

export default Navigation;