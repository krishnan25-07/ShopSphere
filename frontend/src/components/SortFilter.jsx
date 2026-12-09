function SortFilter({ sortOrder, setSortOrder }) {
    return (
        <div className="sort-filter">
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
            >
                <option value="">Sort By Price</option>
                <option value="asc">Price: Low to High</option>
                <option value="desc">Price: High to Low</option>
            </select>
        </div>
    );
}

export default SortFilter;
