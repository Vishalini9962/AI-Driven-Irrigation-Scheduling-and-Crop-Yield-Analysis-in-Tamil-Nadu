import sys
import joblib
import numpy as np
import os
import pandas as pd

# Define model directory
model_dir = os.path.dirname(__file__)  # Get current directory (ml_model)

# Load trained model and encoders
svm_model = joblib.load(os.path.join(model_dir, "svm_model.pkl"))
scaler = joblib.load(os.path.join(model_dir, "scaler.pkl"))
le_crop = joblib.load(os.path.join(model_dir, "le_crop.pkl"))
le_soil = joblib.load(os.path.join(model_dir, "le_soil.pkl"))
le_adaptation = joblib.load(os.path.join(model_dir, "le_adaptation.pkl"))

# Define CSV file path
csv_file_path = os.path.join(model_dir, "crop_data.csv")  # Replace with your CSV file path

# Read input arguments
try:
    crop = sys.argv[1].strip().lower()
    rainfall = float(sys.argv[2])
    temperature = float(sys.argv[3])
    soil_type = sys.argv[4].strip().lower()
except (IndexError, ValueError):
    print("Error: Missing or invalid input arguments!")
    sys.exit(1)

# Function to check CSV for matching values
def check_csv_for_match(crop, rainfall, temperature, soil_type, csv_file_path):
    try:
        # Load CSV file with tab delimiter
        df = pd.read_csv(csv_file_path, delimiter="\t")  # Specify delimiter as tab
        
        # Convert all columns to lowercase for case-insensitive comparison
        df["crop"] = df["crop"].str.lower()
        df["soil_type"] = df["soil_type"].str.lower()
        
        # Search for matching row
        match = df[
            (df["crop"] == crop) &
            (df["rainfall"] == rainfall) &
            (df["temperature"] == temperature) &
            (df["soil_type"] == soil_type)
        ]
        
        # If a match is found, return the adaptation suggestion
        if not match.empty:
            return match.iloc[0]["adaptation_suggestion"]
        else:
            return None
    except Exception as e:
        print(f"Error reading CSV file: {e}")
        return None

# Check CSV for a match
adaptation_suggestion = check_csv_for_match(crop, rainfall, temperature, soil_type, csv_file_path)

# If no match is found in CSV, proceed with SVM prediction
if adaptation_suggestion is None:
    print("No match found in CSV. Proceeding with SVM prediction...")

    # Encode categorical inputs
    try:
        crop_enc = le_crop.transform([crop])[0]
        soil_enc = le_soil.transform([soil_type])[0]
    except ValueError:
        print("Error: Invalid crop or soil type!")
        sys.exit(1)

    # Prepare input for prediction
    X_new = np.array([[crop_enc, rainfall, temperature, soil_enc]])
    feature_names = ["crop", "rainfall", "temperature", "soil_type"]
    X_new_df = pd.DataFrame(X_new, columns=feature_names)
    X_new_scaled = scaler.transform(X_new_df)

    # Predict adaptation suggestion
    prediction = svm_model.predict(X_new_scaled)[0]
    predicted_adaptation = le_adaptation.inverse_transform([prediction])[0]

    # Strict crop-based adaptation filtering
    crop_adaptations = {
    "rice": [
        "Water Management",
        "Use of Climate-Resilient Seeds",
        "Soil Testing and Nutrient Management",
        "Alternate Wetting and Drying",
        "Laser Land Leveling"
    ],
    "maize": [
        "Drip Irrigation",
        "Crop Rotation",
        "Mulching",
        "Drought-Tolerant Varieties",
        "Timely Sowing"
    ],
    "wheat": [
        "Zero Tillage",
        "Early Sowing",
        "Heat-Tolerant Varieties",
        "Efficient Irrigation Scheduling",
        "Soil Fertility Management"
    ],
    "sugarcane": [
        "Trash Mulching",
        "Drip and Fertigation",
        "Use of Ratoon Management Devices",
        "Intercropping",
        "Water Saving Techniques"
    ],
    "cotton": [
        "Rainwater Harvesting",
        "Integrated Pest Management",
        "Use of Short Duration Varieties",
        "Stubble Mulching",
        "Contour Farming"
    ],
    "sorghum": [
        "Dryland Farming Techniques",
        "Use of Drought-Resistant Hybrids",
        "Soil Moisture Conservation",
        "Intercropping with Legumes",
        "Water Harvesting"
    ],
    "millet": [
        "Low Water Demand Cultivation",
        "Sowing in Furrows",
        "Use of Indigenous Seeds",
        "Dry Seeding",
        "Contour Bunding"
    ],
    "groundnut": [
        "Timely Sowing",
        "Mulching",
        "Moisture Stress Management",
        "Crop Residue Retention",
        "Calcium Application in Flowering Stage"
    ],
    "soybean": [
        "Seed Treatment",
        "Row Spacing Optimization",
        "Integrated Weed Management",
        "Drip Irrigation",
        "Fertilizer Application Based on Soil Test"
    ],
    "chickpea": [
        "Use of Wilt-Resistant Varieties",
        "Late Sowing Avoidance",
        "Seed Inoculation with Rhizobium",
        "Moisture Conservation Techniques",
        "Deep Ploughing"
    ],
    "mustard": [
        "Irrigation at Critical Stages",
        "Use of Short Duration Varieties",
        "Frost Protection Measures",
        "Crop Rotation",
        "Micronutrient Application"
    ],
    "pigeonpea": [
        "Intercropping with Millets",
        "Use of Medium Duration Varieties",
        "Water Conservation Practices",
        "In-Situ Moisture Management",
        "IPM for Pod Borer Control"
    ],
    "banana": [
        "Windbreaks and Support Staking",
        "Drip Irrigation",
        "Mulching",
        "Fertigation",
        "Tissue Culture Plants Usage"
    ],
    "tomato": [
        "Use of Shade Nets",
        "IPM for Blight and Fruit Borer",
        "Raised Bed Planting",
        "Mulching",
        "Split Irrigation"
    ],
    "onion": [
        "Bulb Treatment before Sowing",
        "Drip Irrigation",
        "Planting in Ridge and Furrow",
        "Use of Short Duration Varieties",
        "Proper Curing after Harvest"
    ],
    "potato": [
        "Seed Tuber Certification",
        "Earthing Up",
        "Mulching",
        "Integrated Disease Management",
        "Crop Rotation with Legumes"
    ],
    "brinjal": [
        "Use of Fruit and Shoot Borer Resistant Varieties",
        "Soil Solarization",
        "Timely Irrigation",
        "Neem-Based Pest Management",
        "Furrow Planting"
    ],
    "pearl millet": [
        "Drought-Resistant Hybrids",
        "Seed Hardening",
        "Staggered Sowing",
        "Water Harvesting Pits",
        "Rainfed Package of Practices"
    ],
    "barley": [
        "Early Sowing",
        "Moisture Conservation",
        "Zero Tillage",
        "Rotation with Legumes",
        "Stress Tolerant Varieties"
    ],
    "sunflower": [
        "Moisture Conservation",
        "Short Duration Hybrids",
        "Fertilizer Management",
        "Timely Weeding",
        "Foliar Spray of Micronutrients"
    ]
}


    allowed_adaptations = crop_adaptations.get(crop, [])

    if predicted_adaptation in allowed_adaptations:
        adaptation_suggestion = predicted_adaptation
    else:
        if allowed_adaptations:
            adaptation_suggestion = allowed_adaptations[0]
        else:
            adaptation_suggestion = "No suitable adaptation suggestion available for this crop."


# Print result
try:
    print(f"✅ Prediction: {adaptation_suggestion}")
except UnicodeEncodeError:
    print(f"Prediction: {adaptation_suggestion}")  # Without checkmark