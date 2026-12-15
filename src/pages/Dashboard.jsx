import { useState } from "react";
import ExerciseSearch from "../components/ExerciseSearch";
import WorkoutCard from "../components/WorkoutCard";

function Dashboard({ profile }) {
  const [selectedExercises, setSelectedExercises] = useState([]);

  const units = profile?.units || "lbs";
  const bodyWeight = Number(profile?.weight) || 0;

  function addExercise(exercise) {
    const newExercise = {
      ...exercise,
      workoutId: crypto.randomUUID(),
      sets: [
        {
          id: crypto.randomUUID(),
          reps: 0,
          weight: 0
        }
      ]
    };

    setSelectedExercises((previous) => [
      ...previous,
      newExercise
    ]);
  }

  function removeExercise(workoutId) {
    setSelectedExercises((previous) =>
      previous.filter(
        (exercise) => exercise.workoutId !== workoutId
      )
    );
  }

  function updateExerciseSets(workoutId, updatedSets) {
    setSelectedExercises((previous) =>
      previous.map((exercise) =>
        exercise.workoutId === workoutId
          ? { ...exercise, sets: updatedSets }
          : exercise
      )
    );
  }

  const totalSets = selectedExercises.reduce(
    (total, exercise) => total + exercise.sets.length,
    0
  );

  const totalReps = selectedExercises.reduce(
    (total, exercise) =>
      total +
      exercise.sets.reduce(
        (sum, set) => sum + (Number(set.reps) || 0),
        0
      ),
    0
  );

  const totalVolume = selectedExercises.reduce(
    (total, exercise) => {
      const exerciseVolume = exercise.sets.reduce(
        (sum, set) => {
          const reps = Math.max(0, Number(set.reps) || 0);
          const weight = Math.max(0, Number(set.weight) || 0);

          const effectiveWeight =
            exercise.type === "bodyweight"
              ? bodyWeight + weight
              : weight;

          return sum + reps * effectiveWeight;
        },
        0
      );

      return total + exerciseVolume;
    },
    0
  );

  const musclesWorked = [
    ...new Set(
      selectedExercises.flatMap(
        (exercise) => exercise.primaryMuscles
      )
    )
  ];

  return (
    <main>
      <h1>Workout Dashboard</h1>

      <ExerciseSearch onAddExercise={addExercise} />

      <h2>Current Workout</h2>

      {selectedExercises.length === 0 ? (
        <p>No exercises added yet.</p>
      ) : (
        selectedExercises.map((exercise) => (
          <WorkoutCard
            key={exercise.workoutId}
            exercise={exercise}
            onUpdateSets={updateExerciseSets}
            onRemove={() =>
              removeExercise(exercise.workoutId)
            }
            bodyWeight={bodyWeight}
            units={units}
          />
        ))
      )}

      <section>
        <h2>Workout Summary</h2>

        <p>
          <strong>Total Exercises:</strong>{" "}
          {selectedExercises.length}
        </p>

        <p>
          <strong>Total Sets:</strong> {totalSets}
        </p>

        <p>
          <strong>Total Reps:</strong> {totalReps}
        </p>

        <p>
          <strong>Total Volume:</strong>{" "}
          {totalVolume.toLocaleString()} {units}
        </p>

        <p>
          <strong>Main Muscles Worked:</strong>{" "}
          {musclesWorked.length
            ? musclesWorked.join(", ")
            : "None yet"}
        </p>
      </section>
    </main>
  );
}

export default Dashboard;