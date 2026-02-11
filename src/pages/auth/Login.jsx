import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../../api/auth.api";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

const Login = () => {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginApi({ mobile, password });
      login(res.data);

      if (res.data.role === "ROLE_FARMER") navigate("/farmer");
      else if (res.data.role === "ROLE_ADMIN") navigate("/admin");
      else if (res.data.role === "ROLE_STORE_OWNER") navigate("/store");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center text-primary mb-6">
          Login
        </h2>

        <Input label="Mobile" onChange={(e) => setMobile(e.target.value)} />
        <Input
          label="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mt-6">
          <Button variant="primary" onClick={handleLogin}>
            Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;
