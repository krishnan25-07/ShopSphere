import { useState } from "react";

function SearchBar({ searchText, setSearchText }) {
    return (
        <div className="search-bar">
            <input
               type="text"
               placeholder="Search for products..."
               value={searchText}
               onChange={(event) => setSearchText(event.target.value)}
            />
        </div>
    );
}

export default SearchBar;