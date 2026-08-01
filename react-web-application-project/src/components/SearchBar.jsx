export default function SearchBar({ city, setCity, handleSearch }) {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Enter a city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={handleSearch}>
                Search
            </button>
        </div>
    );
}