import { useEffect, useState } from "react";
import api from "../../config/axios";

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);

  useEffect(() => {
    api.get("/schemes").then(res => setSchemes(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Government Schemes</h2>

      {schemes.map(s => (
        <div key={s.id} className="bg-white p-4 rounded shadow mb-3">
          <p className="font-semibold">{s.schemeName}</p>
          <p>{s.benefit}</p>
        </div>
      ))}
    </div>
  );
};

export default Schemes;
