import pandas as pd
import joblib
from sklearn.metrics import accuracy_score, classification_report
from sklearn.dummy import DummyClassifier
import os

# Paths
model_dir = os.path.dirname(__file__)
test_file = os.path.join(model_dir, "test_crop_data.csv")

# Step 1: Read the space-separated CSV with multi-word last column
data = []
with open(test_file, "r", encoding="utf-8-sig") as f:
    next(f)  # Skip header
    for line in f:
        parts = line.strip().split()
        if len(parts) >= 5:
            crop = parts[0]
            rainfall = float(parts[1])
            temperature = float(parts[2])
            soil_type = parts[3]
            adaptation_suggestion = " ".join(parts[4:])  # Join all remaining parts
            data.append([crop, rainfall, temperature, soil_type, adaptation_suggestion])

# Create DataFrame
df = pd.DataFrame(data, columns=["crop", "rainfall", "temperature", "soil_type", "adaptation_suggestion"])

# Step 2: Clean text columns (lowercase + strip)
df["crop"] = df["crop"].str.lower().str.strip()
df["soil_type"] = df["soil_type"].str.lower().str.strip()
df["adaptation_suggestion"] = df["adaptation_suggestion"].str.lower().str.strip()

# Step 3: Load your trained encoders and scaler
le_crop = joblib.load(os.path.join(model_dir, "le_crop.pkl"))
le_soil = joblib.load(os.path.join(model_dir, "le_soil.pkl"))
le_adaptation = joblib.load(os.path.join(model_dir, "le_adaptation.pkl"))
scaler = joblib.load(os.path.join(model_dir, "scaler.pkl"))

# *** NEW: Print known adaptation suggestions ***
print("Known adaptation suggestions in model:")
print(list(le_adaptation.classes_))

# Step 4: Filter out unseen adaptation suggestions (all lowercase for matching)
known_labels = set(label.lower() for label in le_adaptation.classes_)
df = df[df["adaptation_suggestion"].isin(known_labels)]

print(f"✅ Rows after filtering unseen adaptation suggestions: {len(df)}")
if len(df) == 0:
    print("❌ No valid test rows remain after filtering unknown adaptation suggestions.")
    exit()

# Step 5: Map lowercase back to original casing labels before transform
label_map = {label.lower(): label for label in le_adaptation.classes_}
df["adaptation_suggestion"] = df["adaptation_suggestion"].map(label_map)

# Step 6: Encode categorical features
df["crop"] = le_crop.transform(df["crop"])
df["soil_type"] = le_soil.transform(df["soil_type"])
df["adaptation_suggestion"] = le_adaptation.transform(df["adaptation_suggestion"])

# Step 7: Prepare features and labels
X = df[["crop", "rainfall", "temperature", "soil_type"]]
y_true = df["adaptation_suggestion"]

# Step 8: Scale features
X_scaled = scaler.transform(X)
svm_model = joblib.load(os.path.join(model_dir, "svm_model.pkl"))
# Step 8.5: K-Fold Cross-Validation (optional but recommended)
from sklearn.model_selection import StratifiedKFold, cross_val_score

print("\n🔁 Performing K-Fold Cross-Validation (10-fold)...")
kfold = StratifiedKFold(n_splits=10, shuffle=True, random_state=42)
cv_scores = cross_val_score(svm_model, X_scaled, y_true, cv=kfold, scoring='accuracy')

print("K-Fold Cross-Validation Scores:", cv_scores)
print("Mean CV Accuracy:", cv_scores.mean())
print("Standard Deviation:", cv_scores.std())

# Step 9: Load SVM model and predict
svm_model = joblib.load(os.path.join(model_dir, "svm_model.pkl"))
y_pred = svm_model.predict(X_scaled)

# Step 10: Evaluate and print results
svm_acc = accuracy_score(y_true, y_pred)
print("✅ SVM Model Accuracy:", svm_acc)
print(classification_report(y_true, y_pred))

from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay
import matplotlib.pyplot as plt

cm = confusion_matrix(y_true, y_pred)
disp = ConfusionMatrixDisplay(confusion_matrix=cm, display_labels=le_adaptation.classes_)
disp.plot(cmap='Blues', xticks_rotation='vertical')
plt.title('Confusion Matrix')
plt.show()


# Step 11: Dummy classifier baseline for comparison
dummy = DummyClassifier(strategy="most_frequent")
dummy.fit(X_scaled, y_true)
y_dummy = dummy.predict(X_scaled)
baseline_acc = accuracy_score(y_true, y_dummy)

print("🔹 Baseline (Most Frequent) Accuracy:", baseline_acc)

# Step 12: Calculate and print accuracy improvement
improvement = ((svm_acc - baseline_acc) / baseline_acc) * 100 if baseline_acc != 0 else 0
print(f"📈 Accuracy Improvement: {improvement:.2f}%")
