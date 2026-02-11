import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const LandManagement = () => {
  const [lands, setLands] = useState([]);

  useEffect(() => {
    api.get("/lands").then(res => setLands(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Lands</h2>

      {lands.map(land => (
        <div key={land.id} className="bg-white p-4 rounded shadow mb-3">
          <p><b>Area:</b> {land.areaInAcre} acre</p>
          <p><b>Soil:</b> {land.soilType}</p>
          <p><b>Location:</b> {land.village}</p>
        </div>
      ))}

      <Button variant="primary">Add New Land</Button>
    </div>
  );
};

export default LandManagement;
