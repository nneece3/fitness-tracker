import { useState } from "react";
import { exercises } from "../data/exercises";

function ExerciseSearch({ onAddExercise }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Chest",
    "Back",
    "Legs",
    "Shoulders",
    "Arms"
  ];

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch = exercise.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      exercise.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section>
      <h2>Exercise Directory</h2>

      <input
        type="text"
        placeholder="Search exercises..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      <label>
        Muscle Group
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <h3>
        Exercises Found: {filteredExercises.length}
      </h3>

      {filteredExercises.map((exercise) => (
        <div
          key={exercise.id}
          style={{
            border: "1px solid #39ff14",
            padding: "15px",
            marginBottom: "10px"
          }}
        >
          <h3>{exercise.name}</h3>

          <p>
            Primary: {exercise.primaryMuscles.join(", ")}
          </p>

          <p>
            Secondary:{" "}
            {exercise.secondaryMuscles.length
              ? exercise.secondaryMuscles.join(", ")
              : "None"}
          </p>

          <p>
            Type: {exercise.type}
          </p>

          <button
            type="button"
            onClick={() => onAddExercise(exercise)}
          >
            + Add Exercise
          </button>
        </div>
      ))}
    </section>
  );
}

export default ExerciseSearch;