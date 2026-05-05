import React, { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Land from "./land";  // Import Land component
import AdaptationGuide from './AdaptationGuide';
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [prediction, setPrediction] = useState("");
  const [crop, setCrop] = useState(""); // Crop input state

  const [rainfall, setRainfall] = useState(120); // Default value
  const [temperature, setTemperature] = useState(30); // Default value
  const [soilType, setSoilType] = useState(""); // User-defined soil type
  const soilOptions = ["Loamy", "Sandy", "Clay", "Silty", "Peaty", "Chalky"]; // Soil types

  const [districtPrediction, setDistrictPrediction] = useState(null); // State for district prediction
const [district, setDistrict] = useState("");
const [weather, setWeather] = useState(null);

const fetchWeather = async () => {
  if (!district) {
    alert("Please enter a district name.");
    return;
  }

  const apiKey = "28daf2a430fbe60c024387857a018226"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${district},IN&units=metric&appid=${apiKey}`;

  try {
    const response = await axios.get(url);
    setWeather(response.data);
  } catch (error) {
    console.error("Error fetching weather:", error);
    setWeather(null);
  }
};

  // Fetch crop data from backend (GET request)
  useEffect(() => {
    axios.get("http://localhost:5000/api/crops")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching crop data:", error);
      });
  }, []);

  // Make prediction request (POST request)
  const handlePrediction = () => {
    if (!crop || !rainfall || !temperature || !soilType) {
      alert("Please enter all fields.");
      return;
    }

    const requestData = {
      crop: crop.toLowerCase(),
      rainfall: Number(rainfall),
      temperature: Number(temperature),
      soilType: soilType.toLowerCase(),
    };

    console.log("Sending data:", requestData);

    axios.post("http://localhost:5000/predict", requestData)
      .then((response) => {
        console.log("Response received:", response.data);
        setPrediction(response.data.adaptation_suggestion || "No suggestion found");
      })
      .catch((error) => {
        console.error("Error predicting adaptation:", error.response?.data || error.message);
        setPrediction("Error in prediction");
      });
  };

  // **Fetch best district for the given crop**
  const handleDistrictPrediction = () => {
    if (!crop) {
      alert("Please enter a crop name.");
      return;
    }

    axios.get(`http://localhost:5000/predict-district/${crop.toLowerCase()}`)
    .then((response) => {
        console.log("Response received:", response.data);
        setDistrictPrediction(response.data);
    })
    .catch((error) => {
        console.error("Error fetching district prediction:", error.response?.data || error.message);
        setDistrictPrediction({ error: "No district found for this crop" });
    });

  };

  return (
    <Router>
      <div className="background-container">
        <nav>
          <Link to="/land" className="nav-link">
            Suitable Region For Crop
          </Link>
        </nav>

        <Routes>
          <Route 
            path="/" 
            element={
              <div className="main-content">
                <div className="weather-section">
  <h2>Weather Info</h2>
  <label>
    District:
    <select value={district} onChange={(e) => setDistrict(e.target.value)}>
      <option value="">Select a District</option>
      <option value="Chennai">Chennai</option>
       <option value="Kanchipuram">Kanchipuram</option>
       <option value="Chengalpattu">Chengalpattu</option>
      <option value="Madurai">Madurai</option>
      <option value="Coimbatore">Coimbatore</option>
      <option value="Salem">Salem</option>
      <option value="Tiruchirappalli">Tiruchirappalli</option>
      <option value="Erode">Erode</option>
      <option value="Thanjavur">Thanjavur</option>
      <option value="Vellore">Vellore</option>
    </select>
  </label>
  <br />
  <button onClick={fetchWeather}>Get Weather</button>

  {weather && (
  <div className="weather-display">
    <p><strong>District:</strong> {weather.name}</p>
    <p><strong>Temperature:</strong> {weather.main.temp}°C</p>
    <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
    <p><strong>Weather:</strong> {weather.weather[0].description}</p>
    <p><strong>Rainfall:</strong> {weather.rainfall ? `${weather.rainfall} mm` : "No rainfall"}</p>
  </div>
)}

</div>

                <h1>Crop Adaptation Data</h1>
                <div>
                  <h2></h2>
                  <ul>
                    {data.length > 0 ? (
                      data.map((item) => (
                        <li key={item.id}>{item.crop} - {item.adaptation_suggestion}</li>
                      ))
                    ) : (
                      <p></p>
                    )}
                  </ul>
                </div>

                <div>
                  <h2></h2>
                  <label>
                    Crop:
                    <input
                      type="text"
                      value={crop}
                      onChange={(e) => setCrop(e.target.value)}
                    />
                  </label>
                  <br />
                  <label>
                    Rainfall (mm):
                    <input
                      type="number"
                      value={rainfall}
                      onChange={(e) => setRainfall(e.target.value)}
                    />
                  </label>
                  <br />
                  <label>
                    Temperature (°C):
                    <input
                      type="number"
                      value={temperature}
                      onChange={(e) => setTemperature(e.target.value)}
                    />
                  </label>
                  <br />
                  <label>
                    Soil Type:
                    <input
                      type="text"
                      list="soil-types"
                      value={soilType}
                      onChange={(e) => setSoilType(e.target.value)}
                    />
                    <datalist id="soil-types">
                      {soilOptions.map((soil, index) => (
                        <option key={index} value={soil} />
                      ))}
                    </datalist>
                  </label>
                  <br />
                  <button onClick={handlePrediction}>Predict Adaptation</button>
                </div>

           {prediction && (
  <div className="adaptation">
    <h3>Adaptation Suggestion: {prediction}</h3>
    {/* Show detailed description using AdaptationGuide */}
    <AdaptationGuide selectedMethod={prediction} />
  </div>
)}

                <div>
      <AdaptationGuide />
    </div>

                <div>
                  {/* District Prediction Section */}
                </div>
              </div>
            } 
          />
          <Route path="/land" element={<Land />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;