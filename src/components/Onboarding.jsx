import { useState } from "react";

function Onboarding() {
  const [gender, setGender] = useState("Male");
  const [age, setAge] = useState("");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [weight, setWeight] = useState("");
  const [units, setUnits] = useState("lbs");

  const saveProfile = () => {
    const profile = {
      gender,
      age,
      feet,
      inches,
      weight,
      units,
    };

    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    alert("Profile Saved!");
  };

  return (
    <div>
      <h2>Welcome to Fitness Tracker</h2>

      <div>
        <label>Gender</label>
        <br />

        <select
          value={gender}
          onChange={(e) =>
            setGender(e.target.value)
          }
        >
          <option>Male</option>
          <option>Female</option>
        </select>
      </div>

      <br />

      <div>
        <label>Age</label>
        <br />

        <input
          type="number"
          value={age}
          onChange={(e) =>
            setAge(e.target.value)
          }
        />
      </div>

      <br />

      <div>
        <label>Height (feet)</label>
        <br />

        <input
          type="number"
          value={feet}
          onChange={(e) =>
            setFeet(e.target.value)
          }
        />
      </div>

      <br />

      <div>
        <label>Height (inches)</label>
        <br />

        <input
          type="number"
          value={inches}
          onChange={(e) =>
            setInches(e.target.value)
          }
        />
      </div>

      <br />

      <div>
        <label>Weight</label>
        <br />

        <input
          type="number"
          value={weight}
          onChange={(e) =>
            setWeight(e.target.value)
          }
        />
      </div>

      <br />

      <div>
        <label>Units</label>
        <br />

        <select
          value={units}
          onChange={(e) =>
            setUnits(e.target.value)
          }
        >
          <option>lbs</option>
          <option>kg</option>
        </select>
      </div>

      <br />

      <button onClick={saveProfile}>
        Save Profile
      </button>
    </div>
  );
}

export default Onboarding;