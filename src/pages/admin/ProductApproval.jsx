import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const ProductApproval = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/store/admin/pending")
      .then(res => setProducts(res.data));
  }, []);

  const approve = async (id) => {
    await api.post(`/store/admin/approve/${id}`);
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Product Approval</h2>

      {products.map(p => (
        <div key={p.id} className="bg-white p-4 rounded shadow mb-3">
          <p>{p.name}</p>
          <Button onClick={() => approve(p.id)}>Approve</Button>
        </div>
      ))}
    </div>
  );
};

export default ProductApproval;
