const express = require("express");
const csvParser = require("csv-parser");
const fs = require("fs");
const path = require("path");

const router = express.Router();  // ✅ Use express.Router() instead of app

const csvFilePath = path.join(__dirname, "ml_model", "land.csv");

router.get("/:crop", (req, res) => {  // ✅ Change to router.get()
    const crop = req.params.crop.toLowerCase();
    let highestProduction = 0;
    let bestDistrict = null;

    fs.createReadStream(csvFilePath)
        .pipe(csvParser())
        .on("data", (row) => {
            if (row.Crop.toLowerCase() === crop) {
                const production = parseFloat(row.Production);
                if (!isNaN(production) && production > highestProduction) {
                    highestProduction = production;
                    bestDistrict = row.District_Name;
                }
            }
        })
        .on("end", () => {
            if (bestDistrict) {
                res.json({ district: bestDistrict, production: highestProduction });
            } else {
                res.status(404).json({ error: `No data found for ${crop}` });
            }
        })
        .on("error", (err) => {
            console.error("❌ Error reading CSV:", err);
            res.status(500).json({ error: "Internal server error" });
        });
});

module.exports = router; // ✅ Export as a router, not an app
