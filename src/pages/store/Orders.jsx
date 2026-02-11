import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/store")
      .then(res => setOrders(res.data));
  }, []);

  const markShipped = async (orderId) => {
    await api.post(`/orders/${orderId}/ship`);
    alert("Order shipped");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Store Orders</h2>

      {orders.map(order => (
        <div key={order.orderId} className="bg-white p-4 rounded shadow mb-3">
          <p><b>Order:</b> #{order.orderId}</p>
          <p><b>Farmer:</b> {order.farmerName}</p>
          <p><b>Status:</b> {order.status}</p>

          {order.status === "PLACED" && (
            <Button onClick={() => markShipped(order.orderId)}>
              Mark Shipped
            </Button>
          )}
        </div>
      ))}
    </div>
  );
};

export default Orders;
