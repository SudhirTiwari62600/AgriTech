import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const Cart = () => {
  const [cart, setCart] = useState(null);

  const loadCart = () => {
    api.get("/cart").then(res => setCart(res.data));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (productId) => {
    await api.delete("/cart/remove", { data: { productId } });
    loadCart();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-bold mb-4">My Cart 🛒</h2>

      {cart?.items?.map(item => (
        <div key={item.productId} className="bg-white p-4 rounded shadow mb-3">
          <p className="font-semibold">{item.productName}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Price: ₹{item.price}</p>

          <Button variant="danger" onClick={() => removeItem(item.productId)}>
            Remove
          </Button>
        </div>
      ))}

      {cart && (
        <>
          <h3 className="text-lg font-bold mt-4">
            Total: ₹{cart.totalAmount}
          </h3>

          <Button variant="primary" onClick={() => window.location.href="/checkout"}>
            Proceed to Checkout
          </Button>
        </>
      )}
    </div>
  );
};

export default Cart;
