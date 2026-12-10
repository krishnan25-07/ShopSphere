function CategoryFilter({selectedCategory, setSelectedCategory}) {
    return (
        <div className="category-filter">
            <select 
                 value={selectedCategory}
                 onChange={(event) => setSelectedCategory(event.target.value)}
            >
                <option value="">All Categories</option>
                <option value="kitchen-accessories">Kitchen-Accessories</option>
                <option value="home-decoration">Home-Decoration</option>
                <option value="groceries">Groceries</option>
                <option value="laptops">Laptops</option>
            </select>
        </div>
    );
}

export default CategoryFilter;