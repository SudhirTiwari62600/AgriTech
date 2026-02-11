import { useEffect, useState } from "react";
import api from "../../config/axios";

const Analytics = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    api.get("/analytics/admin").then(res => setData(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Platform Analytics 📊</h2>

      <p>Total Trades: {data.totalTrades}</p>
      <p>Total Revenue: ₹{data.totalRevenue}</p>
      <p>Successful Payments: {data.successfulPayments}</p>
    </div>
  );
};

export default Analytics;
