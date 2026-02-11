import { useEffect, useState } from "react";
import { myOrders } from "../../api/order.api";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    myOrders().then(res => setOrders(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Orders</h2>

      {orders.map(order => (
        <div key={order.orderId} className="bg-white p-4 rounded shadow mb-3">
          <p>Order #{order.orderId}</p>
          <p>Status: {order.status}</p>
          <p>Total: ₹{order.totalAmount}</p>
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
