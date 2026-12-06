import { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({
  onFormSubmit,
}: {
  onFormSubmit: (term: string) => void | Promise<void>;
}) => {
  const [term, setTerm] = useState('');

  const onSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmedTerm = term.trim();

    if (!trimmedTerm) {
      return;
    }

    onFormSubmit(trimmedTerm);
  };

  return (
    <div className="searchbar">
      <form onSubmit={onSubmit}>
        <label className="searchbar__label" htmlFor="video-search-input">
          Video Search
        </label>
        <div className="searchbar__controls">
          <input
            id="video-search-input"
            type="text"
            value={term}
            placeholder="Search videos"
            onChange={(event) => setTerm(event.target.value)}
          />
          <button
            type="submit"
            className="searchbar__button"
            disabled={!term.trim()}
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
