import { useEffect, useState } from "react";
import api from "../../config/axios";

const CropLifecycle = () => {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    api.get("/crops/farmer").then(res => setCrops(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Crop Lifecycle</h2>

      {crops.map(crop => (
        <div key={crop.id} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-semibold">{crop.cropName}</h3>
          <p>Status: <b>{crop.status}</b></p>
          <p>Sowing Date: {crop.sowingDate}</p>
          <p>Expected Harvest: {crop.expectedHarvestDate}</p>
        </div>
      ))}
    </div>
  );
};

export default CropLifecycle;
