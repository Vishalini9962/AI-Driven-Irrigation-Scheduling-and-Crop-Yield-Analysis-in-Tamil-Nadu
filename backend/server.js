const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();
const bodyParser = require('body-parser');
const { exec } = require("child_process");
const predictDistrictRoutes = require("./predict_district"); // ✅ Import the router correctly

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
const axios = require("axios");

app.get("/api/weather", async (req, res) => {
  const district = req.query.district;

  if (!district) {
    return res.status(400).json({ error: "District is required" });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;
    console.log("🔑 API Key:", apiKey);


  const url = `https://api.openweathermap.org/data/2.5/weather?q=${district},IN&units=metric&appid=${apiKey}`;

  try {
    const response = await axios.get(url);
    const rainfall = response.data.rain ? response.data.rain["1h"] : 0;
    res.json({
      name: response.data.name,
      temp: response.data.main.temp,
      humidity: response.data.main.humidity,
      description: response.data.weather[0].description,
      rainfall: rainfall,
    });
  } catch (error) {
    console.error("❌ Weather API error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});


app.use('/predict-district', predictDistrictRoutes); // ✅ Use only one route mount

// ✅ Connect to MySQL Database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Visha@99",  // ⚠️ Use .env for security
  database: "agriculture_db",
});

db.connect(err => {
  if (err) {
    console.error("❌ DB Connection Failed:", err.message);
    process.exit(1);  // Stop the server if DB connection fails
  } else {
    console.log("✅ Connected to MySQL");
  }
});

// ✅ Crop Data API
app.get("/api/crops", (req, res) => {
  db.query("SELECT * FROM crops", (err, results) => {
    if (err) {
      console.error("❌ Error fetching crops:", err);
      return res.status(500).json({ error: "Database query failed" });
    }
    res.json(results);
  });
});

// ✅ Test API
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// ✅ Prediction API
app.post('/predict', async (req, res) => {
    console.log("📥 Received Data:", req.body);

    const { crop, rainfall, temperature, soilType } = req.body;
    if (!crop || !rainfall || !temperature || !soilType) {
        return res.status(400).json({ error: "❌ Missing required fields" });
    }

    const pythonCommand = process.platform === "win32" ? "python" : "python3";
    const scriptPath = "ml_model/predict.py";

    exec(`${pythonCommand} ${scriptPath} "${crop}" "${rainfall}" "${temperature}" "${soilType}"`, (error, stdout, stderr) => {
        console.log("⚙️ Executing Python script...");

        if (error) {
            console.error("❌ Error executing Python script:", error);
            return res.status(500).json({ error: "Prediction failed", details: error.message });
        }

        if (stderr) {
            console.error("❌ Python script error:", stderr);
            return res.status(500).json({ error: "Error in script execution", details: stderr });
        }

        console.log("✅ Python script output:", stdout);

        // Extract prediction from output
        const outputLines = stdout.split("\n");
        const predictionLine = outputLines.find(line => line.startsWith("Prediction:"));

        if (predictionLine) {
            const prediction = predictionLine.split(":")[1].trim();
            console.log("✅ Sending Prediction to Frontend:", prediction);
            return res.json({ adaptation_suggestion: prediction });
        } else {
            console.error("❌ No valid prediction found in output!");
            return res.status(500).json({ error: "Invalid prediction output" });
        }
    });
});

const PORT = process.env.PORT || 5000; // ✅ Fix port issue

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
