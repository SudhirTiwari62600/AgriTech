import { useEffect, useState } from "react";
import api from "../../config/axios";
import Button from "../../components/common/Button";

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = () => {
    api.get("/admin/users").then(res => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleStatus = async (id, active) => {
    await api.post("/admin/block-user", { userId: id, active: !active });
    loadUsers();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">User Management</h2>

      {users.map(u => (
        <div key={u.id} className="bg-white p-4 rounded shadow mb-3">
          <p>{u.name} ({u.role})</p>
          <Button
            variant={u.active ? "danger" : "primary"}
            onClick={() => toggleStatus(u.id, u.active)}
          >
            {u.active ? "Block" : "Unblock"}
          </Button>
        </div>
      ))}
    </div>
  );
};

export default UserManagement;
