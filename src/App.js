import React from "react";

function App() {
  const items = ["React", "JavaScript", "CSS"];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Dynamic List</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
