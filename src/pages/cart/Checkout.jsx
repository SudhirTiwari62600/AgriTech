import Button from "../../components/common/Button";
import api from "../../config/axios";

const Checkout = () => {
  const placeOrder = async () => {
    await api.post("/orders/place");
    alert("Order placed successfully");
    window.location.href = "/orders";
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>

      <div className="bg-white p-4 rounded shadow mb-4">
        <p><b>Payment Mode:</b> Cash on Delivery</p>
        <p><b>Delivery:</b> 3–5 working days</p>
      </div>

      <Button variant="primary" onClick={placeOrder}>
        Place Order
      </Button>
    </div>
  );
};

export default Checkout;
