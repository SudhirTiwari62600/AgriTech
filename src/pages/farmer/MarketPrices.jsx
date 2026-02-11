import { useEffect, useState } from "react";
import api from "../../config/axios";

const MarketPrices = () => {
  const [prices, setPrices] = useState([]);

  useEffect(() => {
    api.get("/market/prices").then(res => setPrices(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Market Prices</h2>

      {prices.map((p, i) => (
        <div key={i} className="bg-white p-4 rounded shadow mb-2">
          {p.cropName} – ₹{p.price}/quintal
        </div>
      ))}
    </div>
  );
};

export default MarketPrices;
