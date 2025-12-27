import css from './Searchbar.module.css'

const Searchbar = ({value, onChange, SearchOnSubmit}) => { 
    return (
      <div className={css.main}>
        <form className={css.form} onSubmit={SearchOnSubmit}>
          <button
            className={css.button}
            type="submit"
          />
          <input
            className={css.input}
            type="text"
            placeholder="Search movies"
            value={value}
            onChange={onChange}
          />
        </form>
      </div>
    );};

export default Searchbar;
