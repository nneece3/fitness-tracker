import { useState } from "react";

function Onboarding({ onSave, initialProfile = null }) {
  const [name, setName] = useState(initialProfile?.name || "");
  const [gender, setGender] = useState(initialProfile?.gender || "Male");
  const [age, setAge] = useState(initialProfile?.age || "");
  const [feet, setFeet] = useState(initialProfile?.feet || "");
  const [inches, setInches] = useState(initialProfile?.inches ?? "");
  const [weight, setWeight] = useState(initialProfile?.weight || "");
  const [units, setUnits] = useState(initialProfile?.units || "lbs");

  function handleSubmit(event) {
    event.preventDefault();

    const profile = {
      name: name.trim(),
      gender,
      age: Number(age),
      feet: Number(feet),
      inches: Number(inches),
      weight: Number(weight),
      units,
    };

    onSave(profile);
  }

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto" }}>
      <h1>Fitness Tracker</h1>
      <h2>{initialProfile ? "Edit Your Profile" : "Welcome! Let's Get Started"}</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            Placeholder="Enter your name"
            required
            maxLength="50"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <br /><br />

        <label>
          Gender
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </label>

        <br /><br />

        <label>
          Age
          <input
            type="number"
            min="1"
            max="120"
            required
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </label>

        <br /><br />

        <label>
          Height (feet)
          <input
            type="number"
            min="0"
            max="8"
            required
            value={feet}
            onChange={(e) => setFeet(e.target.value)}
          />
        </label>

        <br /><br />

        <label>
          Height (inches)
          <input
            type="number"
            min="0"
            max="11"
            required
            value={inches}
            onChange={(e) => setInches(e.target.value)}
          />
        </label>

        <br /><br />

        <label>
          Weight ({units})
          <input
            type="number"
            min="1"
            max="1500"
            step="0.1"
            required
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </label>

        <br /><br />

        <label>
          Preferred Units
          <select
            value={units}
            onChange={(e) => {
              const nextUnits = e.target.value;

              if (weight !== "") {
                const converted =
                  nextUnits === "kg"
                    ? Number(weight) / 2.2046226218
                    : Number(weight) * 2.2046226218;

                setWeight(String(Math.round(converted * 10) / 10));
              }

              setUnits(nextUnits);
            }}
          >
            <option value="lbs">lbs</option>
            <option value="kg">kg</option>
          </select>
        </label>

        <br /><br />

        <button type="submit">
          Save Profile
        </button>
      </form>
    </div>
  );
}

export default Onboarding;