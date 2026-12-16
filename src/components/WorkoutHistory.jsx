function WorkoutHistory({ workouts }) {
  return (
    <section>
      <h2>Workout History</h2>

      {workouts.length === 0 ? (
        <p>No completed workouts yet.</p>
      ) : (
        workouts.map((workout) => (
          <div
            key={workout.id}
            style={{
              border: "2px solid #39ff14",
              padding: "20px",
              marginBottom: "15px"
            }}
          >
            <h3>
              {new Date(workout.date).toLocaleDateString()}
            </h3>

            <p>Exercises: {workout.exercises.length}</p>
            <p>Sets: {workout.totalSets}</p>
            <p>Reps: {workout.totalReps}</p>

            <p>
              Volume: {workout.totalVolume.toLocaleString()}{" "}
              {workout.units}
            </p>

            <details>
              <summary>View Exercises</summary>

              {workout.exercises.map((exercise) => (
                <div key={exercise.workoutId}>
                  <h4>{exercise.name}</h4>

                  {exercise.sets.map((set, index) => (
                    <p key={set.id}>
                      Set {index + 1}: {set.reps} reps ×{" "}
                      {set.weight} {workout.units}
                      {exercise.type === "bodyweight"
                        ? " added weight"
                        : ""}
                    </p>
                  ))}
                </div>
              ))}
            </details>
          </div>
        ))
      )}
    </section>
  );
}

export default WorkoutHistory;