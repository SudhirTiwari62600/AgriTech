
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";

const FarmerDashboard = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Farmer Dashboard 🌾</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Total Lands" value="3" />
            <Card title="Active Crops" value="5" />
            <Card title="Orders" value="2" />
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

export default FarmerDashboard;
