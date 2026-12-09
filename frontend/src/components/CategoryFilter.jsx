function CategoryFilter({selectedCategory, setSelectedCategory}) {
    return (
        <div className="category-filter">
            <select 
                 value={selectedCategory}
                 onChange={(event) => setSelectedCategory(event.target.value)}
            >
                <option value="">All Categories</option>
                <option value="beauty">Beauty</option>
                <option value="furniture">Furniture</option>
                <option value="groceries">Groceries</option>
                <option value="electronics">Electronics</option>
            </select>
        </div>
    );
}

export default CategoryFilter;