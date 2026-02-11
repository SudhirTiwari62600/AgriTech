import { Link } from "react-router-dom";
import { useRole } from "../../hooks/useRole";

const Sidebar = () => {
  const role = useRole();

  return (
    <aside className="w-60 min-h-screen bg-primary text-white p-5">
      <ul className="space-y-4">

        {role === "ROLE_FARMER" && (
          <>
            <li><Link to="/farmer">Dashboard</Link></li>
            <li><Link to="/orders">My Orders</Link></li>
            <li><Link to="/contractors">Contractors</Link></li>
          </>
        )}

        {role === "ROLE_ADMIN" && (
          <>
            <li><Link to="/admin">Admin Dashboard</Link></li>
            <li><Link to="/analytics">Analytics</Link></li>
          </>
        )}

      </ul>
    </aside>
  );
};

export default Sidebar;
