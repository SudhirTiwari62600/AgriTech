import { useEffect, useState } from "react";
import api from "../../config/axios";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

const Profile = () => {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    api.get("/farmers/profile").then(res => setProfile(res.data));
  }, []);

  const saveProfile = async () => {
    await api.put("/farmers/profile", profile);
    alert("Profile updated");
  };

  return (
    <div className="p-6 max-w-xl">
      <h2 className="text-xl font-bold mb-4">My Profile</h2>

      <Input label="Village" value={profile.village || ""} 
        onChange={e => setProfile({ ...profile, village: e.target.value })} />

      <Input label="District" value={profile.district || ""} 
        onChange={e => setProfile({ ...profile, district: e.target.value })} />

      <Input label="State" value={profile.state || ""} 
        onChange={e => setProfile({ ...profile, state: e.target.value })} />

      <Button onClick={saveProfile} variant="primary">
        Save Profile
      </Button>
    </div>
  );
};

export default Profile;
