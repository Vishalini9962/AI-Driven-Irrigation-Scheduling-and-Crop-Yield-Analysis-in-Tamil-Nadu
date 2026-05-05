import React, { useState } from 'react';

const adaptationDetails = {
  "Drip Irrigation": `1. Assess the field layout and soil type to plan the drip irrigation system.
2. Lay down the main pipeline and sub-lines along the crop rows.
3. Install emitters (drippers) at the base of each plant to deliver water directly to the roots.
4. Connect the pipeline to a water source with a filter to prevent clogging.
5. Set up a timer or manual valve to regulate water flow as per crop needs.
6. Regularly check emitters for clogs and monitor soil moisture levels to adjust watering frequency.
7. Drip irrigation minimizes water wastage and improves yield by keeping root zones optimally moist.`,

  "Trash Mulching": `1. Choose suitable mulching material (organic like straw/leaves or synthetic like plastic sheets).
2. Clear the area around the plants of weeds and debris.
3. Spread the mulch evenly around the base of plants, leaving a small gap near the stem to prevent rot.
4. Maintain a mulch layer of 2-4 inches depending on the material.
5. Monitor regularly to replenish mulch as it decomposes (in case of organic mulch).
6. Mulching helps in conserving moisture, suppressing weed growth, and maintaining soil temperature.`,

"Mulching": `1. Choose suitable mulching material (organic like straw/leaves or synthetic like plastic sheets).
2. Clear the area around the plants of weeds and debris.
3. Spread the mulch evenly around the base of plants, leaving a small gap near the stem to prevent rot.
4. Maintain a mulch layer of 2-4 inches depending on the material.
5. Monitor regularly to replenish mulch as it decomposes (in case of organic mulch).
6. Mulching helps in conserving moisture, suppressing weed growth, and maintaining soil temperature.`,

  "Crop Rotation": `1. Divide the field into plots for planning sequential cropping.
2. Select a rotation plan where different crops (legumes, cereals, root crops) follow each other over seasons.
3. Avoid planting the same crop or crops of the same family in the same plot consecutively.
4. Track soil nutrient use and replenish using organic manure or fertilizers as needed.
5. After each harvest, record yield and soil health observations for planning future rotations.
6. Crop rotation breaks pest/disease cycles, improves soil fertility, and enhances overall productivity.`,

  "Contour Plowing": `1. Survey the land to mark contour lines perpendicular to the slope.
2. Use plowing equipment to plow along the contour lines, not up and down the slope.
3. Construct small ridges or bunds along contours to slow water flow.
4. Sow seeds in the furrows along the contours.
5. Regularly check and maintain contour ridges after rains to prevent erosion.
6. This technique reduces runoff and soil erosion and helps retain soil moisture.`,

  "Rainwater Harvesting": `1. Identify rooftops or open areas suitable for collecting rainwater.
2. Install gutters and pipes to channel rainwater into storage tanks or recharge pits.
3. Use filters (sand, gravel, mesh) to remove debris before water enters the tank.
4. Design overflow mechanisms to prevent flooding during heavy rainfall.
5. Regularly clean filters and tanks to maintain water quality.
6. Harvested rainwater can be used for irrigation or groundwater recharge during dry periods.`,

  "Soil Testing and Nutrient Management": `1. Collect soil samples from different parts of the field at a depth of 15–20 cm.
2. Send samples to a lab or use a soil testing kit to analyze nutrient levels (NPK, pH, organic matter).
3. Based on the test results, choose suitable fertilizers or organic amendments.
4. Apply fertilizers as per recommended dosage and timing for the crop.
5. Re-test soil periodically (annually or seasonally) to monitor changes and refine inputs.
6. Helps ensure optimal crop growth, prevents over-fertilization, and improves soil health.`,

  "Agroforestry": `1. Select compatible tree species that provide shade, windbreaks, or nitrogen fixation (e.g., neem, moringa, gliricidia).
2. Plant trees in rows or around the farm boundaries depending on the chosen model (alley cropping, boundary planting).
3. Ensure proper spacing between trees and crops to avoid competition.
4. Maintain trees through regular pruning and thinning.
5. Harvest tree products (fruits, firewood, fodder) as per the growth cycle.
6. Agroforestry enhances biodiversity, improves microclimate, and adds income diversity.`,

  "Integrated Pest Management (IPM)": `1. Regularly monitor crops for signs of pest infestation and identify pests.
2. Use biological controls like ladybugs, parasitoids, or fungal sprays that target specific pests.
3. Introduce pest-resistant crop varieties.
4. Use physical methods like traps (light/sticky traps) and mechanical removal of infested plants.
5. Apply chemical pesticides only as a last resort and follow proper dosage and timing.
6. Rotate crops and maintain farm hygiene to prevent pest buildup.
7. IPM minimizes crop losses and reduces pesticide use while maintaining ecological balance.`,

  "Use of Climate-Resilient Seeds": `1. Identify crops and varieties bred for drought, flood, or heat tolerance from agricultural institutions.
2. Procure certified seeds from reliable sources.
3. Follow recommended sowing dates and seed treatment procedures.
4. Implement suitable agronomic practices like spacing and watering based on the variety.
5. Monitor crop growth and compare performance with conventional varieties.
6. These seeds improve yield stability under adverse weather conditions.`,

  "Zero Tillage": `1. Avoid plowing or disturbing the soil before sowing.
2. Use a seed drill to plant seeds directly into undisturbed soil with residue from the previous crop.
3. Apply pre-emergent herbicides if necessary to manage weeds.
4. Retain crop residue on the field surface to act as mulch.
5. Monitor soil health and moisture retention throughout the season.
6. Zero tillage conserves soil structure, reduces erosion, and lowers fuel/labor costs.`,

"Seed Tuber Certification": `1. Select healthy, disease-free tubers (usually potatoes or yams) from a known source or previous certified stock.
2. Submit samples of the selected seed tubers to a recognized agricultural certification agency or research station.
3. Undergo laboratory testing and field inspection to check for genetic purity, disease resistance, and physical quality.
4. Ensure the seed tubers meet standards for size, shape, sprouting ability, and absence of pests/pathogens.
5. Label and document each lot of certified tubers with tracking information for traceability.
6. Receive certification tag or seal from the authority after approval.
7. Store certified tubers in a cool, dry, and pest-free environment until planting.
8. Using certified seed tubers ensures healthy crop establishment, improves yield, and minimizes disease spread.`
,

   "Flood Irrigation": `1. Level the field to ensure uniform water distribution.
2. Construct bunds or levees around the field to retain water.
3. Allow water to flow from a canal, well, or pump into the field.
4. Let water cover the entire field to a shallow depth (2-4 inches).
5. Stop water flow when the desired depth is reached and allow it to infiltrate.
6. Drain excess water to avoid waterlogging.
7. Flood irrigation is simple and suitable for crops like rice but may lead to water wastage if not managed well.`,

"Sprinkler Irrigation": `1. Design the sprinkler layout based on crop type, field size, and water availability.
2. Set up a main water line and lateral pipes with sprinkler heads at appropriate intervals.
3. Connect the system to a pump or pressurized water source.
4. Turn on the system to spray water over crops in a uniform manner.
5. Adjust the pressure and nozzle settings to ensure adequate coverage.
6. Monitor wind conditions to prevent uneven watering.
7. Sprinkler irrigation conserves water, reduces runoff, and mimics natural rainfall.`,

"Terracing": `1. Identify slopes that are prone to erosion or runoff.
2. Construct step-like flat platforms (terraces) across the slope contour.
3. Build retaining walls using stones, earth, or reinforced materials to hold terrace structure.
4. Level the surface of each terrace to support uniform crop planting.
5. Install drainage channels to direct excess water safely.
6. Regularly maintain terrace walls and drainage to prevent erosion.
7. Terracing reduces soil erosion, enhances water retention, and makes sloped land cultivable.`,

"Cover Cropping": `1. Select suitable cover crops like clover, rye, or mustard based on the main crop rotation plan.
2. Sow cover crops during off-season or between main crop cycles.
3. Allow cover crops to grow and cover the soil surface.
4. Before planting the main crop, mow and incorporate cover crop residues into the soil.
5. Monitor for pests or diseases in the cover crop.
6. Cover cropping improves soil fertility, reduces erosion, suppresses weeds, and enhances biodiversity.`,

"Precision Farming": `1. Use GPS, remote sensing, or IoT sensors to gather field data (soil moisture, nutrient levels, crop health).
2. Analyze data using software tools or AI models to generate field maps and recommendations.
3. Apply water, fertilizer, and pesticides variably based on site-specific needs using automated equipment.
4. Continuously monitor crop performance with real-time data.
5. Adjust strategies seasonally or in response to environmental conditions.
6. Precision farming optimizes input use, reduces costs, and increases yield while minimizing environmental impact.`,

"Integrated Pest Management (IPM)": `1. Regularly monitor crops for signs of pests, diseases, and natural enemies.
2. Use cultural methods like crop rotation, sanitation, and resistant varieties to reduce pest habitat.
3. Introduce biological controls such as predators or parasitoids (e.g., ladybugs, trichogramma).
4. Apply mechanical control methods like traps or barriers where needed.
5. Resort to chemical pesticides only as a last option, using targeted, low-toxicity products.
6. Continuously evaluate effectiveness and adjust strategies.
7. IPM minimizes chemical use while maintaining crop health and environmental safety.`,

"Water Harvesting": `1. Identify areas where rainwater can be collected (rooftops, slopes, open land).
2. Construct harvesting structures like ponds, check dams, or tanks.
3. Install gutters or channels to direct rainwater into storage.
4. Filter and store water to prevent contamination and evaporation.
5. Use stored water during dry spells or for supplemental irrigation.
6. Maintain harvesting structures to avoid siltation or leaks.
7. Water harvesting supports irrigation needs and enhances groundwater recharge.`,

"Climate-Resilient Seeds": `1. Select seed varieties that are tolerant to drought, flood, pests, or salinity based on local climate risks.
2. Source certified, high-quality seeds from research institutes or seed banks.
3. Test small plots before scaling to larger fields.
4. Follow proper sowing time, depth, and spacing recommended for the variety.
5. Monitor crop performance under variable weather conditions.
6. Store leftover seeds properly for future use.
7. Using climate-resilient seeds ensures better productivity and crop survival during climate extremes.`,

"Water Management":    `1. Assess water availability and usage requirements for the specific crop and growth stage.  
2. Choose a suitable irrigation method (drip, sprinkler, furrow) based on soil type and terrain.  
3. Create a water scheduling plan considering weather forecasts and soil moisture data.  
4. Install flow meters or sensors to monitor water usage and avoid over-irrigation.  
5. Use mulching or bunds to reduce evaporation and runoff.  
6. Train farmers on water-saving practices and maintenance of irrigation systems.  
7. Efficient water management conserves resources, enhances crop yield, and prevents waterlogging.`,
"Furrow Irrigation": `1. Plow the field to form parallel furrows (trenches) between crop rows.  
2. Level the field to ensure uniform water distribution along the furrows.  
3. Connect the furrow inlets to a water source using pipes or channels.  
4. Allow water to flow along the furrows and seep into the soil near the plant roots.  
5. Monitor flow rate and duration to prevent runoff or water stagnation.  
6. Close the inlet once adequate water has infiltrated.  
7. Furrow irrigation is cost-effective and suitable for row crops in medium-textured soils.
`,
"Sprinkler Irrigation": `1. Design the layout with mainline, sub-main, and lateral pipes based on field size and crop type.  
2. Install sprinklers at suitable intervals to ensure uniform coverage.  
3. Connect the system to a pressurized water source (pump/tank).  
4. Turn on the system and adjust sprinkler nozzles for appropriate spray pattern.  
5. Monitor the application rate to avoid overwatering or soil erosion.  
6. Periodically check for clogs or leaks in nozzles and pipes.  
7. Sprinkler irrigation saves labor and provides even water application over large areas.
`,
"Flood Irrigation": `1. Level the field and divide it into smaller plots or basins using bunds.  
2. Construct channels to guide water into each basin or plot.  
3. Open the inlet to allow water to flow and flood the field.  
4. Monitor water depth and stop the flow once the field is saturated.  
5. Ensure proper drainage to prevent waterlogging or salt buildup.  
6. Maintain channels and bunds regularly for efficient water flow.  
7. Though water-intensive, flood irrigation is simple and widely used in paddy cultivation.
`,
"Use of Shade Nets": `1. Assess crop sensitivity to heat or intense sunlight to determine the need for shade.
2. Select suitable shade nets based on shading percentage (e.g., 35%, 50%, 75%) and crop type.
3. Install support structures like bamboo poles or metal frames around the planting area.
4. Secure the shade net tightly over the frame to prevent sagging or wind damage.
5. Ensure proper ventilation by maintaining space between the crop canopy and the net.
6. Regularly inspect for wear and tear and reposition the net as the crop grows.
7. Shade nets reduce heat stress, prevent moisture loss, and enhance crop quality.`,

"Fertilizer Management": `1. Conduct a soil test to determine existing nutrient levels and deficiencies.
2. Choose appropriate fertilizers (organic or inorganic) based on crop needs and soil report.
3. Apply basal fertilizers during soil preparation before planting.
4. Use split applications for nitrogen-rich fertilizers during different crop growth stages.
5. Incorporate fertilizers into the soil to prevent nutrient runoff or volatilization.
6. Avoid over-fertilization to reduce soil degradation and groundwater contamination.
7. Fertilizer management ensures optimal plant growth and sustainable soil health.`,

"Conservation Tillage": `1. Minimize soil disturbance by avoiding deep plowing; use no-till or reduced-till equipment.
2. Leave crop residues (like straw or stalks) on the field surface to protect the soil.
3. Use cover crops or mulch to improve organic matter and reduce erosion.
4. Apply herbicides selectively for weed control if tillage is reduced.
5. Monitor soil compaction and use shallow harrows or chisels if necessary.
6. Adjust planting equipment for residue-covered fields to ensure proper seed placement.
7. Conservation tillage improves soil structure, retains moisture, and supports biodiversity.`,

"Drought-Resistant Varieties": `1. Identify and select certified drought-tolerant crop varieties suited for your region.
2. Source seeds from reputable suppliers or agricultural extension centers.
3. Prepare land with moisture-conserving practices like mulching or contour farming.
4. Sow seeds at the recommended spacing and depth to optimize water usage.
5. Apply minimal irrigation based on crop needs and local rainfall patterns.
6. Monitor plant performance and growth habit under limited water conditions.
7. Drought-resistant varieties ensure stable yields during water-scarce periods.`,

"Soil Amendment": `1. Test soil to identify deficiencies in structure, pH, salinity, or nutrient content.
2. Choose amendments based on issues—lime for acidic soils, gypsum for saline soils, compost for low organic matter.
3. Apply amendments evenly across the field and incorporate them into the topsoil using light tillage.
4. Water the field lightly to activate the amendment and help it interact with soil particles.
5. Monitor soil changes over time using periodic soil testing.
6. Repeat amendment application as necessary based on crop cycle and soil response.
7. Soil amendments improve fertility, water retention, and root development.`,

"Hydroponic Cultivation": `1. Select a hydroponic system type (e.g., NFT, deep water culture, drip system) based on available space and crop.
2. Set up a nutrient reservoir, growing channels, and water pump system.
3. Mix a balanced nutrient solution containing all macro and micronutrients.
4. Insert seedlings into net pots with inert media (e.g., cocopeat, rock wool) and place them into the hydroponic structure.
5. Ensure continuous nutrient flow or regular feeding cycles based on the system used.
6. Monitor pH (5.5–6.5) and EC levels of the nutrient solution regularly.
7. Hydroponics enables high-density, soil-less cultivation with efficient water and nutrient use.`,

"Organic Fertilizers": `1. Prepare or procure organic fertilizers such as compost, vermicompost, manure, or biofertilizers.
2. Apply compost or farmyard manure during soil preparation before planting.
3. Use liquid biofertilizers (like Azospirillum, Phosphobacteria) as seed treatments or foliar sprays.
4. Reapply organic inputs periodically based on crop stage and soil nutrient demand.
5. Mix green manures into the soil during the off-season to boost organic content.
6. Avoid chemical fertilizer overlap to maintain the purity of organic practices.
7. Organic fertilizers enhance soil microbial activity, structure, and long-term fertility.`,

"Cover Cropping": `1. Choose cover crops like legumes (e.g., cowpea, clover), grasses, or buckwheat based on soil needs.
2. Sow seeds after harvesting the main crop or during the off-season.
3. Allow cover crops to grow for 4–8 weeks to establish root systems and biomass.
4. Mow or incorporate the cover crop into the soil before it sets seed to avoid competition.
5. Use cover crop residues as green manure by tilling them into the topsoil.
6. Avoid applying synthetic herbicides or pesticides during cover crop growth.
7. Cover cropping prevents erosion, improves soil fertility, and supports biodiversity.`
,
"Low Water Demand Cultivation": `1. Select crops known for low water requirements such as millets, pulses, oilseeds, or drought-resistant vegetables.
2. Assess local rainfall patterns and soil type to determine water availability and retention capacity.
3. Prepare the land using conservation practices like mulching or zero/reduced tillage to minimize water loss.
4. Sow seeds with proper spacing to reduce competition for water and ensure healthy root development.
5. Use efficient irrigation methods like drip or furrow irrigation only when necessary, avoiding overwatering.
6. Schedule irrigation during critical growth stages such as flowering and grain filling rather than frequent watering.
7. Monitor crop performance regularly and adopt intercropping or crop rotation with legumes to maintain soil moisture and fertility.
8. Low water demand cultivation promotes water conservation, reduces input costs, and improves resilience to climate change.`
,
"Seed Treatment": `1. Select high-quality, disease-free seeds suitable for the target crop and region.
2. Choose an appropriate seed treatment method—chemical, biological, or physical—based on prevalent soil-borne diseases and pests.
3. For chemical treatment: use fungicides/insecticides as per guidelines and coat seeds uniformly before sowing.
4. For biological treatment: use beneficial microbes like Trichoderma or Rhizobium to enhance disease resistance and nitrogen fixation.
5. For physical treatment: soak, dry, or scarify seeds to break dormancy or improve germination rate.
6. Allow treated seeds to dry in shade (if wet treatment is used) before sowing to prevent rot.
7. Store treated seeds in a cool, dry place and use within the recommended time frame.
8. Seed treatment improves germination, reduces seedling mortality, and enhances crop establishment under stress conditions.`
,

};

const AdaptationResult = ({ selectedMethod }) => {
  if (!selectedMethod) return null;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">{selectedMethod}</h2>
      <p className="whitespace-pre-wrap text-gray-700">
        {adaptationDetails[selectedMethod] || "No details available for this method."}
      </p>
    </div>
  );
};

export default AdaptationResult;