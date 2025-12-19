import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then(res => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products. Please try again.");
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
}

export default useProducts;
