import { useState, useEffect } from "react";
// Dashboard components and storage helpers
import ExerciseSearch from "../components/ExerciseSearch";
import WorkoutCard from "../components/WorkoutCard";
import {
  saveCurrentWorkout,
  loadCurrentWorkout,
  clearCurrentWorkout,
  saveCompletedWorkout,
  loadWorkoutHistory
} from "../utils/workoutStorage";
import WorkoutHistory from "../components/WorkoutHistory";
import "./DashboardLayout.css";

function Dashboard({ profile }) {
  // Restore the active workout and recent workout history when the dashboard loads
  const [selectedExercises, setSelectedExercises] = useState(
  () => loadCurrentWorkout()
  );

  const [workoutHistory, setWorkoutHistory] = useState(
    () => loadWorkoutHistory()
  );

  // Automatically save whenever the workout changes
  useEffect(() => {
    saveCurrentWorkout(selectedExercises);
  }, [selectedExercises]);

  // Apply the user's measurement and body-weight preferences to the dashboard
  const units = profile?.units || "lbs";
  const bodyWeight = Number(profile?.weight) || 0;

  // Exercise management: add, remove, and update exercises in the active workout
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

  // Workout totals used for the live summary and completed workout record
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

  // Complete the workout: validate, save, refresh history, and reset the current session
  function finishWorkout() {
    if (selectedExercises.length === 0) {
      alert("Add at least one exercise before finishing.");
      return;
    }

    const completedWorkout = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      exercises: structuredClone(selectedExercises),
      totalSets,
      totalReps,
      totalVolume,
      musclesWorked,
      units
    };

    try {
      saveCompletedWorkout(completedWorkout);
    } catch (error) {
      console.error("Could not save workout:", error);
      alert("Workout could not be saved.");
      return;
    }

    setWorkoutHistory(loadWorkoutHistory());
    setSelectedExercises([]);
    clearCurrentWorkout();

    alert("WORKOUT COMPLETE! NEW SESSION SAVED!");
  }

  
   return (
  <div className="dashboard-layout">

    {/* LEFT SIDEBAR */}

    <aside className="dashboard-sidebar">

      <div className="dashboard-card">

        <h2>ATHLETE PROFILE</h2>

        <h3>{profile?.name || "Athlete"}</h3>

        <p>
          Weight: {profile?.weight} {units}
        </p>

        <p>
          Height: {profile?.feet} ft {profile?.inches} in
        </p>

        <p>
          Age: {profile?.age}
        </p>

      </div>

      <div className="dashboard-card">

        <h2>TRAINING STATS</h2>

        <p>Completed Workouts: {workoutHistory.length}</p>

        <p>Total Sets Today: {totalSets}</p>

        <p>Total Reps Today: {totalReps}</p>

      </div>

    </aside>


    {/* CENTER WORKOUT AREA */}

    <main className="dashboard-main">

      <div className="dashboard-card">

        <h2>EXERCISE DIRECTORY</h2>

        <ExerciseSearch onAddExercise={addExercise} />

      </div>


      <div className="dashboard-card">

        <h2>CURRENT WORKOUT</h2>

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

        <button
          type="button"
          onClick={finishWorkout}
          disabled={selectedExercises.length === 0}
        >
          FINISH WORKOUT
        </button>

      </div>


      <div className="dashboard-card">

        <h2>WORKOUT SUMMARY</h2>

        <p>Total Exercises: {selectedExercises.length}</p>

        <p>Total Sets: {totalSets}</p>

        <p>Total Reps: {totalReps}</p>

        <p>
          Total Volume: {totalVolume.toLocaleString()} {units}
        </p>

        <p>
          Main Muscles:{" "}
          {musclesWorked.length
            ? musclesWorked.join(", ")
            : "None yet"}
        </p>

      </div>

    </main>


    {/* RIGHT SIDEBAR */}

    <aside className="dashboard-sidebar">

      <div className="dashboard-card">

        <WorkoutHistory workouts={workoutHistory} />

      </div>


      <div className="dashboard-card">

        <h2>PERSONAL RECORDS</h2>

        <p>Coming soon</p>

      </div>


      <div className="dashboard-card">

        <h2>TRAINING INSIGHTS</h2>

        <p>Progress charts coming soon</p>

      </div>

    </aside>

  </div>
);
}

export default Dashboard;