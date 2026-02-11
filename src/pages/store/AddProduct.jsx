import { useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

const AddProduct = () => {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stockQuantity: "",
    description: "",
  });

  const addProduct = async () => {
    await api.post("/store/product", form);
    alert("Product added successfully");
    window.location.href = "/store/products";
  };

  return (
    <div className="p-6 max-w-xl">
      <h2 className="text-xl font-bold mb-4">Add Product</h2>

      <Input label="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <Input label="Category" onChange={e => setForm({ ...form, category: e.target.value })} />
      <Input label="Price" type="number" onChange={e => setForm({ ...form, price: e.target.value })} />
      <Input label="Stock Quantity" type="number" onChange={e => setForm({ ...form, stockQuantity: e.target.value })} />
      <Input label="Description" onChange={e => setForm({ ...form, description: e.target.value })} />

      <Button variant="primary" onClick={addProduct}>
        Add Product
      </Button>
    </div>
  );
};

export default AddProduct;
