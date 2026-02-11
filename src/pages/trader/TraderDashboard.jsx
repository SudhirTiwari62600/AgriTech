// import Navbar from "../../layout/Navbar";
// import Sidebar from "../../layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";

const TraderDashboard = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Trader Dashboard 📈</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Available Crops" value="12" />
            <StatCard title="Active Trades" value="4" />
            <StatCard title="Completed Trades" value="18" />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <p className="text-gray-500">{title}</p>
    <h2 className="text-3xl font-bold text-primary">{value}</h2>
  </div>
);

export default TraderDashboard;
