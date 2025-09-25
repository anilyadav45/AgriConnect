// Simulated disease detection function
// In a real app, this would call an AI model API

// Mock database of crop diseases
const cropDiseases = [
  {
    id: "d1",
    disease: "Leaf Blight",
    scientificName: "Alternaria triticina",
    confidence: 92,
    description:
      "Leaf blight is a fungal disease that affects wheat and other cereal crops. It creates brown spots on the leaves which later enlarge and cause the leaf to dry up.",
    symptoms: [
      "Small brown spots on leaves",
      "Yellow halo around the spots",
      "Spots enlarge and become irregular in shape",
      "Affected leaves dry up and wither",
    ],
    treatments: [
      "Spray Copper Oxychloride @ 2.5 gm/liter of water",
      "Spray Propiconazole 25% EC @ 1 ml/liter of water",
      "Repeat the spray at an interval of 10-12 days",
      "Remove and destroy affected leaves",
    ],
    preventions: [
      "Use disease-resistant varieties",
      "Adopt crop rotation",
      "Use balanced fertilizers",
      "Maintain field sanitation",
      "Treat the seeds before sowing",
    ],
    severity: "medium",
    affectedCrops: ["Wheat", "Barley", "Maize"],
    imageUrl: "/placeholder.svg?height=300&width=300",
  },
  {
    id: "d2",
    disease: "Yellow Rust",
    scientificName: "Puccinia striiformis",
    confidence: 88,
    description:
      "Yellow rust is a major disease of wheat that creates yellow stripes on the leaves. It spreads rapidly in cool and moist weather and can reduce crop yield by 30-40%.",
    symptoms: [
      "Yellow, linear pustules (stripes) on leaves",
      "Stripes run parallel to the leaf veins",
      "The entire leaf turns yellow as the disease progresses",
      "In severe cases, grains become shriveled",
    ],
    treatments: [
      "Spray Propiconazole 25% EC @ 1 ml/liter of water",
      "Spray Trifloxystrobin 25% + Tebuconazole 50% @ 0.4 gm/liter of water",
      "Repeat the spray at an interval of 15 days",
    ],
    preventions: [
      "Use resistant varieties like HD-2967, HD-3086",
      "Timely sowing (from the last week of October to mid-November)",
      "Use balanced fertilizers",
      "Regularly monitor the field",
    ],
    severity: "high",
    affectedCrops: ["Wheat"],
    imageUrl: "/placeholder.svg?height=300&width=300",
  },
  {
    id: "d3",
    disease: "Blast",
    scientificName: "Magnaporthe oryzae",
    confidence: 95,
    description:
      "Blast is a major disease of rice that affects the leaves, stems, and panicles. It is a fungal disease that spreads rapidly in high humidity and temperature.",
    symptoms: [
      "Diamond-shaped brown spots on leaves",
      "Spots later enlarge to become irregular",
      "The affected part dries up",
      "Panicles turn black and break",
    ],
    treatments: [
      "Spray Tricyclazole 75% WP @ 0.6 gm/liter of water",
      "Spray Isoprothiolane 40% EC @ 1.5 ml/liter of water",
      "Repeat the spray at an interval of 10-15 days",
    ],
    preventions: [
      "Use disease-resistant varieties",
      "Use nitrogen fertilizer in a balanced way",
      "Ensure proper water management in the field",
      "Treat the seeds before sowing",
    ],
    severity: "high",
    affectedCrops: ["Rice"],
    imageUrl: "/placeholder.svg?height=300&width=300",
  },
]

// Function to simulate disease detection
export const detectDisease = async (imageUrl: string): Promise<any> => {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // For demo purposes, randomly select a disease from the database
  // In a real app, this would use computer vision to analyze the image
  const randomIndex = Math.floor(Math.random() * cropDiseases.length)
  return cropDiseases[randomIndex]
}