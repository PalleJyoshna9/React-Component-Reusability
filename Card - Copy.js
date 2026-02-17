import React from "react";

function Card({ title, description }) {
  return (
    <div style={styles.card}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "20px",
    margin: "10px",
    borderRadius: "8px",
    width: "250px",
    boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
  }
};

export default Card;
