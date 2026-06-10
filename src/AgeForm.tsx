import { useState } from "react";

type AgeFormProps = {
  onSubmit: (age: number) => void;
};

function AgeForm({
  onSubmit,
}: AgeFormProps) {
  const [age, setAge] =
    useState<number>(0);

  const [error, setError] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (age < 16) {
      setError(
        "Age must be 16 or older"
      );
      return;
    }

    setError("");

    onSubmit(age);

    setAge(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Age Form</h2>

      <input
        type="number"
        placeholder="Enter age"
        onChange={(e) =>
          setAge(Number(e.target.value))
        }
      />

      {error && <p>{error}</p>}

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default AgeForm;