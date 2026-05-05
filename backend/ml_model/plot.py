import matplotlib.pyplot as plt

# Data
epochs = list(range(1, 11))  # Simulate 10 training epochs
accuracy = [76.4, 80.1, 83.2, 85.7, 87.5, 89.0, 90.1, 91.0, 91.5, 91.87]  # Final accuracy is 91.87%

# Plot
plt.figure(figsize=(10, 6))
plt.plot(epochs, accuracy, marker='o', linestyle='-', color='green', linewidth=2)
plt.title('Model Accuracy over Epochs - AI-Driven Irrigation and Crop Yield Analysis', fontsize=14)
plt.xlabel('Epoch', fontsize=12)
plt.ylabel('Accuracy (%)', fontsize=12)
plt.xticks(epochs)
plt.ylim(70, 95)
plt.grid(True)
plt.annotate('Final Accuracy: 91.87%', xy=(10, 91.87), xytext=(6.5, 88),
             arrowprops=dict(facecolor='black', arrowstyle='->'),
             fontsize=12)

plt.tight_layout()
plt.show()
