function WorkoutCard({
  exercise,
  onUpdateSets,
  onRemove,
  bodyWeight,
  units
}) {
  const sets = exercise.sets || [];
  const isBodyweight = exercise.type === "bodyweight";

  function addSet() {
    const newSet = {
      id: crypto.randomUUID(),
      reps: 0,
      weight: 0
    };

    onUpdateSets(exercise.workoutId, [...sets, newSet]);
  }

  function updateSet(setId, field, value) {
    const updatedSets = sets.map((set) =>
      set.id === setId
        ? { ...set, [field]: value }
        : set
    );

    onUpdateSets(exercise.workoutId, updatedSets);
  }

  function removeSet(setId) {
    onUpdateSets(
      exercise.workoutId,
      sets.filter((set) => set.id !== setId)
    );
  }

  function getEffectiveWeight(set) {
    const weight = Number(set.weight) || 0;

    return isBodyweight
      ? bodyWeight + weight
      : weight;
  }

  const totalVolume = sets.reduce((total, set) => {
    return total +
      (Number(set.reps) || 0) * getEffectiveWeight(set);
  }, 0);

  const totalReps = sets.reduce(
    (total, set) => total + (Number(set.reps) || 0),
    0
  );

  return (
    <div
      style={{
        border: "1px solid #e5e5e5",
        padding: "20px",
        marginBottom: "20px"
      }}
    >
      <h3>{exercise.name}</h3>

      <p>
        Primary Muscles: {exercise.primaryMuscles.join(", ")}
      </p>

      <p>
        Type: {isBodyweight ? "Bodyweight" : "Weighted"}
      </p>

      {sets.map((set, index) => (
        <div
          key={set.id}
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            flexWrap: "wrap",
            marginBottom: "12px"
          }}
        >
          <strong>Set {index + 1}</strong>

          <label>
            Reps
            <input
              type="number"
              min="0"
              step="1"
              value={set.reps}
              onChange={(e) =>
                updateSet(
                  set.id,
                  "reps",
                  e.target.value
                )
              }
              style={{ width: "85px" }}
            />
          </label>

          <label>
            {isBodyweight ? "Added Weight" : "Weight"} ({units})
            <input
              type="number"
              min="0"
              step="0.5"
              value={set.weight}
              onChange={(e) =>
                updateSet(
                  set.id,
                  "weight",
                  e.target.value
                )
              }
              style={{ width: "110px" }}
            />
          </label>

          <button
            type="button"
            onClick={() => removeSet(set.id)}
          >
            Remove Set
          </button>
        </div>
      ))}

      <button type="button" onClick={addSet}>
        + Add Set
      </button>

      <p>
        <strong>Total Reps:</strong> {totalReps}
      </p>

      <p>
        <strong>Exercise Volume:</strong>{" "}
        {totalVolume.toLocaleString()} {units}
      </p>

      <button type="button" onClick={onRemove}>
        Remove Exercise
      </button>
    </div>
  );
}

export default WorkoutCard;