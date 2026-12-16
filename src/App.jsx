import { useState } from "react";
import Onboarding from "./components/Onboarding";
import Dashboard from "./pages/Dashboard";

function App() {
  const [profile, setProfile] = useState(() => {
    try {
      const savedProfile = localStorage.getItem("profile");

      return savedProfile ? JSON.parse(savedProfile) : null;
    } catch {
      return null;
    }
  });

  const [editingProfile, setEditingProfile] = useState(false);

  function saveProfile(newProfile) {
    localStorage.setItem("profile", JSON.stringify(newProfile));

    setProfile(newProfile);
    setEditingProfile(false);
  }

  if (!profile || editingProfile) {
    return (
      <Onboarding
        initialProfile={profile}
        onSave={saveProfile}
      />
    );
  }

  return (
    <div>
      <header>
        <h1>Fitness Tracker</h1>
        <h2>Welcome back, {profile.name || "Athlete"}!</h2>

        <button onClick={() => setEditingProfile(true)}>
          Edit Profile
        </button>
      </header>

      <Dashboard profile={profile} />

    </div>
  );
}

export default App;