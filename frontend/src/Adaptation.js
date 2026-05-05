import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Adaptation.css";

function Adaptation() {
  const [adaptations, setAdaptations] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/adaptations")
      .then((response) => setAdaptations(response.data))
      .catch((error) => console.error("Error fetching adaptation data:", error));
  }, []);

  return (
    <div className="adaptation-container">
      <h1>Adaptation Strategies</h1>
      <ul>
        {adaptations.map((item) => (
          <li key={item.id}><strong>{item.crop}:</strong> {item.suggestion}</li>
        ))}
      </ul>
    </div>
  );
}

export default Adaptation;
