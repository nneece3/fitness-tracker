const CURRENT_WORKOUT_KEY = "fitness_current_workout";
const WORKOUT_HISTORY_KEY = "fitness_workout_history";

export function saveCurrentWorkout(exercises) {
  try {
    localStorage.setItem(
      CURRENT_WORKOUT_KEY,
      JSON.stringify(exercises)
    );
  } catch (error) {
    console.error("Could not save workout:", error);
  }
}

export function loadCurrentWorkout() {
  try {
    const saved = localStorage.getItem(CURRENT_WORKOUT_KEY);

    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not load workout:", error);
    return [];
  }
}

export function clearCurrentWorkout() {
  localStorage.removeItem(CURRENT_WORKOUT_KEY);
}

export function saveCompletedWorkout(workout) {
  const history = loadWorkoutHistory();

  const updatedHistory = [workout, ...history];

  localStorage.setItem(
    WORKOUT_HISTORY_KEY,
    JSON.stringify(updatedHistory)
  );
}

export function loadWorkoutHistory() {
  try {
    const saved = localStorage.getItem(WORKOUT_HISTORY_KEY);

    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not load workout history:", error);
    return [];
  }
}