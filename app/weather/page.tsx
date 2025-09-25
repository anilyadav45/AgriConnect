"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft, CloudRain, Sun, Wind, Droplets, ThermometerSun, Calendar, Info, RefreshCw, MapPin,
  Cloud, Loader2, AlertTriangle, Search, Cloudy, Thermometer, Leaf, Sprout, Tractor
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"

// --- Helper function to get a dynamic weather icon ---
const getWeatherIcon = (condition: string, size: number) => {
  const lowerCaseCondition = condition?.toLowerCase() || "";
  if (lowerCaseCondition.includes("rain")) return <CloudRain size={size} className="text-gray-500" />;
  if (lowerCaseCondition.includes("clear") || lowerCaseCondition.includes("sunny")) return <Sun size={size} className="text-yellow-500" />;
  if (lowerCaseCondition.includes("clouds")) return <Cloudy size={size} className="text-gray-500" />;
  return <Cloud size={size} className="text-gray-500" />;
};


// --- API Configuration (from your code) ---
const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
const crops = ["Wheat", "Rice", "Corn"]

// --- Helper Functions to Process API Data (from your code) ---
const mapApiConditionToAppCondition = (apiCondition: string) => {
  const lowerCaseCondition = apiCondition.toLowerCase()
  if (lowerCaseCondition.includes("rain")) return "rainy"
  if (lowerCaseCondition.includes("clear")) return "sunny"
  if (lowerCaseCondition.includes("clouds")) return "cloudy"
  return "partly-cloudy"
}

const processForecastData = (forecastList: any[]) => {
  const dailyData: { [key: string]: any } = {}
  forecastList.forEach((entry) => {
    const date = entry.dt_txt.split(" ")[0]
    if (!dailyData[date]) {
      dailyData[date] = entry
    }
  })
  return Object.values(dailyData).slice(0, 5).map((dayData, index) => {
    const date = new Date(dayData.dt * 1000)
    const dayName = index === 0 ? "Today" : date.toLocaleDateString("en-US", { weekday: "long" })
    return {
      day: dayName,
      date: date.toLocaleDateString("en-US", { day: "numeric", month: "short" }),
      temp: Math.round(dayData.main.temp),
      condition: mapApiConditionToAppCondition(dayData.weather[0].main),
      rainfall: dayData.rain ? dayData.rain["3h"] || 0 : 0,
      humidity: dayData.main.humidity,
    }
  })
}

// --- Farming Recommendations (from your code) ---
const getRecommendations = (weather: any, crop: string) => {
  if (!weather) return []
  const recommendations = { Wheat: [{ condition: "sunny", text: "In bright sun, irrigate in the morning or evening. Maintain water levels in the crop.", icon: "water", priority: "high" }, { condition: "rainy", text: "Do not let water accumulate in the field during rain. Ensure proper drainage.", icon: "drainage", priority: "high" }, { condition: "any", text: "Monitor the crop regularly and treat immediately if signs of pests or diseases appear.", icon: "monitor", priority: "medium" }], Rice: [{ condition: "sunny", text: "Maintain a water level of 5 cm in the field. Increase water amount in high temperatures.", icon: "water", priority: "high" }, { condition: "rainy", text: "Drain excess water from the field during heavy rainfall.", icon: "drainage", priority: "high" }, { condition: "any", text: "Apply nitrogen fertilizer and ensure weed control.", icon: "fertilizer", priority: "medium" }], Corn: [{ condition: "sunny", text: "Irrigate regularly in hot weather, especially during flowering and grain formation.", icon: "water", priority: "high" }, { condition: "rainy", text: "Excessive moisture can cause fungal diseases. Consider spraying fungicide.", icon: "disease", priority: "high" }, { condition: "any", text: "Regularly check the crop for Fall Armyworm and take control measures.", icon: "pest", priority: "medium" }] }
  const currentCondition = weather.condition
  const selectedCrop = crop as keyof typeof recommendations
  return recommendations[selectedCrop].filter((rec) => rec.condition === currentCondition || rec.condition === "any")
}

// --- Main Weather Page Component ---
export default function WeatherPage() {
  const [weatherData, setWeatherData] = useState<any>(null)
  const [forecastData, setForecastData] = useState<any[]>([])
  const [location, setLocation] = useState("")
  const [cityInput, setCityInput] = useState("Mumbai")
  const [selectedCrop, setSelectedCrop] = useState(crops[0])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()
  const [lastUpdatedTime, setLastUpdatedTime] = useState("");

  const fetchWeatherData = async (city: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city},india&APPID=${API_KEY}&units=metric`
      const weatherResponse = await fetch(weatherUrl)
      if (!weatherResponse.ok) { throw new Error("City not found. Please enter a valid city name.") }
      const current = await weatherResponse.json()
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city},india&APPID=${API_KEY}&units=metric`
      const forecastResponse = await fetch(forecastUrl)
      const forecast = await forecastResponse.json()
      setWeatherData({ temp: Math.round(current.main.temp), humidity: current.main.humidity, windSpeed: Math.round(current.wind.speed * 3.6), condition: mapApiConditionToAppCondition(current.weather[0].main), rainfall: current.rain ? current.rain["1h"] || 0 : 0, })
      setForecastData(processForecastData(forecast.list))
      setLocation(`${current.name}, ${current.sys.country}`)
      setLastUpdatedTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
      toast({ title: "Weather Updated", description: `Successfully fetched weather for ${current.name}.` })
    } catch (err: any) {
      setError(err.message || "Failed to fetch weather data. Please try again.")
      toast({ title: "Error", description: err.message || "Could not fetch weather data.", variant: "destructive" })
      setWeatherData(null)
      setForecastData([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchWeatherData(cityInput)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (cityInput.trim()) {
      fetchWeatherData(cityInput.trim())
    }
  }

  const recommendations = getRecommendations(weatherData, selectedCrop)

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white/70 backdrop-blur-sm sticky top-0 z-10 p-4 flex items-center gap-2 border-b">
        <Link href="/">
          <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
        </Link>
        <h1 className="text-lg font-semibold">Weather Dashboard</h1>
      </header>

      <div className="p-4 md:p-6 space-y-6">
        {/* Search Section */}
        <div className="flex flex-col sm:flex-row gap-2">
          <form onSubmit={handleSearch} className="flex flex-1 gap-2">
            <Input type="text" value={cityInput} onChange={(e) => setCityInput(e.target.value)} placeholder="Enter city name..." />
            <Button type="submit" disabled={isLoading}>{isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}</Button>
          </form>
          <Button variant="outline" className="flex items-center gap-2" onClick={() => fetchWeatherData(cityInput)} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </Button>
        </div>

        {/* Conditional Rendering for Main Content */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center pt-24">
            <Loader2 className="h-12 w-12 animate-spin text-green-600" />
            <p className="mt-4 text-gray-500">Fetching latest weather data...</p>
          </div>
        ) : error ? (
          <Card className="bg-red-50 border-red-200 text-red-800">
            <CardHeader><CardTitle className="flex items-center gap-2"><AlertTriangle />Oops! Something went wrong.</CardTitle></CardHeader>
            <CardContent><p>{error}</p></CardContent>
          </Card>
        ) : (
          weatherData && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Current & Forecast */}
              <div className="lg:col-span-1 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-medium">{location}</CardTitle>
                    <p className="text-sm text-gray-500">Last updated: {lastUpdatedTime}</p>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-6xl font-bold">{weatherData.temp}°C</span>
                      <p className="text-lg capitalize text-gray-600">{weatherData.condition}</p>
                    </div>
                    {getWeatherIcon(weatherData.condition, 80)}
                  </CardContent>
                  <div className="p-6 pt-0 grid grid-cols-3 divide-x text-center">
                    <div className="px-2"> <h4 className="font-semibold">{weatherData.humidity}%</h4> <p className="text-xs text-gray-500">Humidity</p> </div>
                    <div className="px-2"> <h4 className="font-semibold">{weatherData.windSpeed} km/h</h4> <p className="text-xs text-gray-500">Wind</p> </div>
                    <div className="px-2"> <h4 className="font-semibold">{weatherData.rainfall} mm</h4> <p className="text-xs text-gray-500">Rainfall</p> </div>
                  </div>
                </Card>

                <Card>
                  <CardHeader><CardTitle>5-Day Forecast</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    {forecastData.map((day, index) => (
                      <div key={index} className="flex items-center justify-between border-t py-2 first:border-none first:pt-0 last:pb-0">
                        <p className="font-medium w-1/3">{day.day}</p>
                        <div className="w-1/3 flex justify-center">{getWeatherIcon(day.condition, 24)}</div>
                        <p className="w-1/3 text-right font-semibold">{day.temp}°C</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Recommendations */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Farming Advisory</CardTitle>
                    <div className="flex gap-2 pt-4">
                      {crops.map((crop) => (
                        <Button key={crop} size="sm" variant={selectedCrop === crop ? "default" : "outline"} onClick={() => setSelectedCrop(crop)}>
                          {crop}
                        </Button>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="recommendations">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="recommendations"><Leaf className="h-4 w-4 mr-2" />Recommendations</TabsTrigger>
                        <TabsTrigger value="calendar"><Calendar className="h-4 w-4 mr-2" />Calendar</TabsTrigger>
                      </TabsList>
                      <TabsContent value="recommendations" className="pt-4 space-y-3">
                        {recommendations.map((rec, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className="flex-shrink-0 text-green-600 pt-1"><Sprout size={20}/></div>
                            <p className="text-sm text-gray-700">{rec.text}</p>
                          </div>
                        ))}
                      </TabsContent>
                      <TabsContent value="calendar" className="pt-4 space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0 text-green-600 pt-1"><Tractor size={20}/></div>
                          <p className="text-sm text-gray-700"><b>Land Prep & Sowing:</b> Ensure proper tillage and timely sowing for {selectedCrop}.</p>
                        </div>
                         <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0 text-green-600 pt-1"><Droplets size={20}/></div>
                          <p className="text-sm text-gray-700"><b>Irrigation:</b> Monitor soil moisture and irrigate at critical growth stages.</p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </div>
          )
        )}
      </div>
    </main>
  )
}