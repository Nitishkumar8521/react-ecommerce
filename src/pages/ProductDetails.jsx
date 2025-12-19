import Loader from "../components/Loader";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getProductById } from "../api/productApi";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-lg mt-6 grid md:grid-cols-2 gap-6">
      <img
        src={product.thumbnail}
        className="w-full h-80 object-cover rounded"
      />

      <div>
        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
        <p className="text-gray-600 mb-4">{product.description}</p>

        <p className="text-xl font-semibold text-indigo-600 mb-2">
          ₹{product.price}
        </p>

        <p className="mb-2">⭐ {product.rating}</p>

        <p className="text-sm text-gray-500">Category: {product.category}</p>
      </div>
    </div>
  );
}

export default ProductDetails;
