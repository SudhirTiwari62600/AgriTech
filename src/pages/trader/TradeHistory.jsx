import { useEffect, useState } from "react";
import api from "../../config/axios";

const TradeHistory = () => {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    api.get("/trades/trader")
      .then(res => setTrades(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Trade History</h2>

      {trades.map(trade => (
        <div
          key={trade.id}
          className="bg-white p-4 rounded shadow mb-3"
        >
          <p><b>Crop:</b> {trade.cropName}</p>
          <p><b>Farmer:</b> {trade.farmerName}</p>
          <p><b>Quantity:</b> {trade.quantityQuintal} quintal</p>
          <p><b>Rate:</b> ₹{trade.finalRate}</p>
          <p>
            <b>Status:</b>{" "}
            <span className="text-primary">{trade.status}</span>
          </p>
        </div>
      ))}
    </div>
  );
};

export default TradeHistory;
