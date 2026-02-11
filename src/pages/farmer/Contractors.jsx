import { useEffect, useState } from "react";
import api from "../../config/axios";

const Contractors = () => {
  const [contractors, setContractors] = useState([]);

  useEffect(() => {
    api.get("/contractors/search?district=Varanasi&workType=HARVESTING")
      .then(res => setContractors(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Contractors</h2>

      {contractors.map(c => (
        <div key={c.id} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-semibold">{c.name}</h3>
          <p>📞 {c.mobile}</p>
          <p>{c.workType}</p>
        </div>
      ))}
    </div>
  );
};

export default Contractors;
