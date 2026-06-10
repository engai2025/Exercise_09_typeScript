import { useState } from "react";

type EmailFormProps = {
  onSubmit: (email: string) => void;
};

function EmailForm({ onSubmit }: EmailFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit(email);

    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Email Form</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default EmailForm;