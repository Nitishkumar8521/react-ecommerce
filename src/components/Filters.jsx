function Filters({ setSearch, setCategory, setSort }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col md:flex-row gap-4">
      
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 rounded w-full md:w-1/3"
      />

      <select
        onChange={(e) => setCategory(e.target.value)}
        className="border px-3 py-2 rounded w-full md:w-1/4"
      >
        <option value="">All Categories</option>
        <option value="smartphones">Smartphones</option>
        <option value="laptops">Laptops</option>
      </select>

      <select
        onChange={(e) => setSort(e.target.value)}
        className="border px-3 py-2 rounded w-full md:w-1/4"
      >
        <option value="">Sort</option>
        <option value="price">Price: Low → High</option>
        <option value="rating">Rating</option>
      </select>

    </div>
  );
}

export default Filters;
