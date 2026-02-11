import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const SchemeManagement = () => {
  const [schemes, setSchemes] = useState([]);

  useEffect(() => {
    api.get("/schemes").then(res => setSchemes(res.data));
  }, []);

  const syncScheme = async () => {
    await api.post("/schemes/sync", {
      schemeName: "PM-KISAN",
      description: "Income support to farmers",
      ministry: "Agriculture",
      state: "ALL",
      crop: "ALL",
      benefit: "₹6000/year",
      eligibility: "Small & marginal farmers",
      applyLink: "https://pmkisan.gov.in",
      source: "DATA_GOV_IN",
    });

    alert("Scheme synced successfully");
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Scheme Management</h2>
        <Button onClick={syncScheme}>Sync Scheme</Button>
      </div>

      {schemes.map(s => (
        <div key={s.id} className="bg-white p-4 rounded shadow mb-3">
          <p className="font-semibold">{s.schemeName}</p>
          <p>{s.benefit}</p>
          <a
            href={s.applyLink}
            target="_blank"
            className="text-primary underline"
          >
            Apply Link
          </a>
        </div>
      ))}
    </div>
  );
};

export default SchemeManagement;
