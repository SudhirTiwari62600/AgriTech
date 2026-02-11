import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/store/product")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">My Products</h2>
        <Button variant="primary" onClick={() => window.location.href="/store/add"}>
          Add Product
        </Button>
      </div>

      {products.map(p => (
        <div key={p.id} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-semibold">{p.name}</h3>
          <p>Category: {p.category}</p>
          <p>Price: ₹{p.price}</p>
          <p>Stock: {p.stockQuantity}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
