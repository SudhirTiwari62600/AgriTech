import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const BuyCrop = () => {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    api.get("/trades/available")
      .then(res => setCrops(res.data));
  }, []);

  const buyCrop = async (cropId) => {
    await api.post("/trades/buy", {
      cropId,
      quantityQuintal: 5,
      offeredRate: 2300
    });
    alert("Trade initiated successfully");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Buy Crops</h2>

      {crops.map(crop => (
        <div
          key={crop.id}
          className="bg-white p-4 rounded shadow mb-3 flex justify-between"
        >
          <div>
            <h3 className="font-semibold">{crop.cropName}</h3>
            <p>Farmer: {crop.farmerName}</p>
            <p>Quantity: {crop.expectedYieldQuintal} quintal</p>
            <p>Expected Price: ₹{crop.expectedRate}</p>
          </div>

          <Button
            variant="primary"
            onClick={() => buyCrop(crop.id)}
          >
            Buy
          </Button>
        </div>
      ))}
    </div>
  );
};

export default BuyCrop;
