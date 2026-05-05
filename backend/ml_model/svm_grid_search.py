import pandas as pd
import joblib
from sklearn.svm import SVC
from sklearn.model_selection import GridSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report
import os

# Paths
model_dir = os.path.dirname(__file__)
train_file = os.path.join(model_dir, "crop_data.csv")  # Your training CSV

# Step 1: Load and preprocess training data (adjust based on your existing preprocessing)
data = []
with open(train_file, "r", encoding="utf-8-sig") as f:
    next(f)
    for line in f:
        parts = line.strip().split()
        if len(parts) >= 5:
            crop = parts[0]
            rainfall = float(parts[1])
            temperature = float(parts[2])
            soil_type = parts[3]
            adaptation_suggestion = " ".join(parts[4:])
            data.append([crop, rainfall, temperature, soil_type, adaptation_suggestion])

df = pd.DataFrame(data, columns=["crop", "rainfall", "temperature", "soil_type", "adaptation_suggestion"])

# Lowercase and strip
df["crop"] = df["crop"].str.lower().str.strip()
df["soil_type"] = df["soil_type"].str.lower().str.strip()
df["adaptation_suggestion"] = df["adaptation_suggestion"].str.lower().str.strip()

# Load label encoders (ensure these are already fit on training data)
le_crop = joblib.load(os.path.join(model_dir, "le_crop.pkl"))
le_soil = joblib.load(os.path.join(model_dir, "le_soil.pkl"))
le_adaptation = joblib.load(os.path.join(model_dir, "le_adaptation.pkl"))

# Encode features and target
df["crop"] = le_crop.transform(df["crop"])
df["soil_type"] = le_soil.transform(df["soil_type"])

# Map labels back to original casing for encoding target
label_map = {label.lower(): label for label in le_adaptation.classes_}
df["adaptation_suggestion"] = df["adaptation_suggestion"].map(label_map)
df = df.dropna(subset=["adaptation_suggestion"])  # drop rows with unknown labels
df["adaptation_suggestion"] = le_adaptation.transform(df["adaptation_suggestion"])

X = df[["crop", "rainfall", "temperature", "soil_type"]]
y = df["adaptation_suggestion"]

# Scale features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Step 2: Define the SVM and parameter grid
svm = SVC()

param_grid = {
    'C': [0.1, 1, 10, 100],          # Regularization parameter
    'kernel': ['linear', 'rbf'],     # Kernel type
    'gamma': ['scale', 'auto']       # Kernel coefficient for 'rbf'
}

# Step 3: Setup GridSearchCV
grid_search = GridSearchCV(svm, param_grid, cv=5, scoring='accuracy', n_jobs=-1, verbose=2)

# Step 4: Run Grid Search
grid_search.fit(X_scaled, y)

# After running grid_search.fit(X_scaled, y) and printing best params:

best_svm = grid_search.best_estimator_

print("Best parameters found:", grid_search.best_params_)
print("Best cross-validation accuracy:", grid_search.best_score_)

print("\nClassification Report on Training Data:")
y_pred = best_svm.predict(X_scaled)
print(classification_report(y, y_pred))

# Save model and scaler for future use
joblib.dump(best_svm, os.path.join(model_dir, "svm_model.pkl"))
joblib.dump(scaler, os.path.join(model_dir, "scaler.pkl"))
print("Model and scaler saved successfully!")
