import React from "react";
import Card from "./components/Card";

function App() {
  return (
    <div style={{ display: "flex" }}>
      <Card
        title="React"
        description="React is a JavaScript library for building UI."
      />

      <Card
        title="Node.js"
        description="Node.js is used for backend development."
      />

      <Card
        title="Sequelize"
        description="Sequelize is an ORM for SQL databases."
      />
    </div>
  );
}

export default App;
