import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const ContractorApproval = () => {
  const [contractors, setContractors] = useState([]);

  useEffect(() => {
    api.get("/contractors/admin/pending")
      .then(res => setContractors(res.data));
  }, []);

  const verify = async (id) => {
    await api.post(`/contractors/admin/verify/${id}`);
    setContractors(contractors.filter(c => c.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Contractor Approval</h2>

      {contractors.map(c => (
        <div key={c.id} className="bg-white p-4 rounded shadow mb-3">
          <p>{c.name} – {c.workType}</p>
          <Button onClick={() => verify(c.id)}>Verify</Button>
        </div>
      ))}
    </div>
  );
};

export default ContractorApproval;
