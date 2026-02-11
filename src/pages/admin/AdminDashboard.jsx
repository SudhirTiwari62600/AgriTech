import { useEffect, useState } from "react";
import api from "../../config/axios";
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
const AdminDashboard = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    api.get("/admin/dashboard").then(res => setData(res.data));
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Admin Dashboard 🛠️</h1>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card title="Users" value={data.totalUsers} />
            <Card title="Farmers" value={data.totalFarmers} />
            <Card title="Traders" value={data.totalTraders} />
            <Card title="Revenue" value={`₹${data.totalRevenue}`} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <p className="text-gray-500">{title}</p>
    <h2 className="text-3xl font-bold text-primary">{value}</h2>
  </div>
);

export default AdminDashboard;
