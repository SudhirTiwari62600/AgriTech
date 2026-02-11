import { useEffect, useState } from "react";
import api from "../../config/axios";

const Inventory = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/store/product")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Inventory</h2>

      {products.map(p => (
        <div key={p.id} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-semibold">{p.name}</h3>
          <p>
            Stock:{" "}
            <span className={p.stockQuantity < 5 ? "text-red-600" : "text-green-600"}>
              {p.stockQuantity}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
};

export default Inventory;
