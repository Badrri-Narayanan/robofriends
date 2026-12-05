import { setSearchQuery } from '../../redux/searchSlice';
import { useAppDispatch, useAppSelector } from '../../redux/store';

const SearchBox = () => {
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector((state) => state.search.searchQuery);

  return (
    <div className="search-control">
      <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
        <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <input
        className="search-input"
        value={searchQuery}
        type="search"
        aria-label="Search robots"
        onChange={(event) => dispatch(setSearchQuery(event.target.value))}
        placeholder="Search robots"
      />
    </div>
  );
};

export default SearchBox;
