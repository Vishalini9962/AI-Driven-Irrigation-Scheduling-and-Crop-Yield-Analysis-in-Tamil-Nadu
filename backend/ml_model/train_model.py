import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.svm import SVC  # Import SVM
from sklearn.preprocessing import StandardScaler, LabelEncoder
import joblib
import os

# Define paths
model_dir = os.path.dirname(__file__)  # Get current directory (ml_model)
data_path = os.path.join(model_dir, "crop_data.csv")  # Ensure correct data path

# Load dataset
df = pd.read_csv(data_path, sep="\t")

# Standardize column names
df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")

# Ensure required columns exist
required_columns = {"crop", "rainfall", "temperature", "soil_type", "adaptation_suggestion"}
if not required_columns.issubset(df.columns):
    raise ValueError(f"Missing required columns! Found: {df.columns.tolist()}")

# Standardize categorical data
df["crop"] = df["crop"].str.strip().str.lower()
df["soil_type"] = df["soil_type"].str.strip().str.lower()

# Convert categorical data to numerical using Label Encoding
le_crop = LabelEncoder()
le_soil = LabelEncoder()
le_adaptation = LabelEncoder()

df["crop"] = le_crop.fit_transform(df["crop"])
df["soil_type"] = le_soil.fit_transform(df["soil_type"])
df["adaptation_suggestion"] = le_adaptation.fit_transform(df["adaptation_suggestion"])

# Define features and target
X = df[["crop", "rainfall", "temperature", "soil_type"]]
y = df["adaptation_suggestion"]

# Standardize numerical features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train-Test Split
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

# Train SVM Model
svm_model = SVC(kernel="linear", probability=True)
svm_model.fit(X_train, y_train)

# Save Model and Encoders inside the ml_model folder
joblib.dump(svm_model, os.path.join(model_dir, "svm_model.pkl"))
joblib.dump(scaler, os.path.join(model_dir, "scaler.pkl"))
joblib.dump(le_crop, os.path.join(model_dir, "le_crop.pkl"))
joblib.dump(le_soil, os.path.join(model_dir, "le_soil.pkl"))
joblib.dump(le_adaptation, os.path.join(model_dir, "le_adaptation.pkl"))

print("SVM Model Trained and Saved in 'ml_model/'")
