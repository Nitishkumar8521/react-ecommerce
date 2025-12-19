import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import { useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";

function Home() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  let filtered = products
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (category ? p.category === category : true));

  if (sort === "price") filtered.sort((a, b) => a.price - b.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (filtered.length === 0) {
    return <p className="text-center py-20 text-gray-500">No products found</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Filters
        setSearch={setSearch}
        setCategory={setCategory}
        setSort={setSort}
      />

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
