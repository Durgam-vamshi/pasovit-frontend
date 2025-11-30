export default function Filters({
  search,
  setSearch,
  category,
  setCategory,
  size,
  setSize,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  onApply,
}) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-4 flex flex-wrap gap-3">
      <div>
        <label className="text-xs">Search</label>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        />
      </div>

      <div>
        <label className="text-xs">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value="">All</option>
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
        </select>
      </div>

      <div>
        <label className="text-xs">Size</label>
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value="">Any</option>
          <option>S</option>
          <option>M</option>
          <option>L</option>
          <option>XL</option>
        </select>
      </div>

      <div>
        <label className="text-xs">Min Price</label>
        <input
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="border w-20 px-2 py-1 rounded text-sm"
        />
      </div>

      <div>
        <label className="text-xs">Max Price</label>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="border w-20 px-2 py-1 rounded text-sm"
        />
      </div>

      <button
        onClick={onApply}
        className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
      >
        Apply
      </button>
    </div>
  );
}
