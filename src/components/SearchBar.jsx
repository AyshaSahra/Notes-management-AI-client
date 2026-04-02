import './SearchBar.css';

const SearchBar = ({ searchTerm, onSearchChange, placeholder = "Search resources..." }) => {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchTerm && (
        <button
          className="clear-search"
          onClick={() => onSearchChange('')}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
