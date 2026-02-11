import { useState } from "react";
import { registerApi } from "../../api/auth.api";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    password: "",
    role: "ROLE_FARMER",
  });

  const register = async () => {
    await registerApi(form);
    alert("Registered successfully. Please login.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-4">Register</h2>

        <Input label="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Mobile" onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
        <Input
          label="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Button onClick={register} variant="primary">
          Register
        </Button>
      </div>
    </div>
  );
};

export default Register;
