import { useState } from "react";

export default function InstructorGate({ onAuthorize }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const lower = name.trim().toLowerCase();

    if (lower === "quinn" || lower === "jade") {
      setError("");
      onAuthorize();
    } else {
      setError("Name not recognized. Please enter Quinn or Jade.");
    }
  }

  return (
    <div className="instructor-gate">
      <h2>Instructor Access Required</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Quinn or Jade"
        />
        <button type="submit">Enter</button>
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  );
}