function SearchBar({ setSearch }) {
return (
<input
className="search"
placeholder="Search for a country..."
onChange={(e) => setSearch(e.target.value)}
/>
);
}

export default SearchBar;