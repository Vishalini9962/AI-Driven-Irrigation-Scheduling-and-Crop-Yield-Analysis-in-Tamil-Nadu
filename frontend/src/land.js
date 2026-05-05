import React, { useState } from "react";

const crops = [
       "Paddy", "Maize", "Brinjal", "Cashewnut", "Citrus Fruit", "Coconut", "Coriander",
    "Cucumber", "Drum Stick", "Dry chillies", "Garlic", "Grapes", "Jack Fruit", "Lab-Lab", "Mango",
    "Onion", "Orange", "Other Citrus Fruit", "Other Fresh Fruits", "Other Vegetables", "Papaya",
    "Pome Fruit", "Pome Granet", "Redish", "Ribed Guard", "Snak Guard", "Sugarcane", "Tapioca",
    "Tomato", "Turmeric", "Water Melon", "Yam", "Arhar/Tur", "Bajra", "Castor seed", "Cotton(lint)",
    "Groundnut", "Horse-gram", "Jowar", "Korra", "Maize", "Moong(Green Gram)", "Other Kharif pulses",
    "Ragi", "Rice", "Sesamum", "Small millets", "Sunflower", "Urad", "Gram", "Arecanut", "Ash Gourd",
    "Banana", "Beans & Mutter(Vegetable)", "Beet Root", "Bhindi", "Bitter Gourd", "Black pepper",
    "Cardamom", "Pump Kin", "Sweet potato", "Arhar/Tur", "Bajra",  
];

function Land() {
    const [crop, setCrop] = useState("");
    const [result, setResult] = useState(null);

    const fetchDistrict = async () => {
        if (!crop) return;
        try {
            const response = await fetch(`http://localhost:5000/predict-district/${crop}`);
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    return (
        <div className="land-container">
            <h2>Predict Best District for Crop</h2>
            <select value={crop} onChange={(e) => setCrop(e.target.value)}>
                <option value="">Select a crop</option>
                {crops.map((cropName, index) => (
                    <option key={index} value={cropName}>{cropName}</option>
                ))}
            </select>
            <button onClick={fetchDistrict}>Predict</button>

            {result && (
                <div className="result-box">
                    {result.error ? (
                        <p>{result.error}</p>
                    ) : (
                        <>
                            <h3>Suggested District: {result.district}</h3>
                            <p>Production: {result.production}</p>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

export default Land;