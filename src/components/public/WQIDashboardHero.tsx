import { MapPin, Info, Share2, Heart, Droplets, Wind, Waves, Thermometer, CloudSun, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import BoyHealthy from "@/assets/wqi-boy-healthy.png";
import BoyModerate from "@/assets/wqi-boy-moderate.png";
import BoyIll from "@/assets/wqi-boy-ill.png";
import { useState, useEffect } from "react";
import { weatherService, type WeatherData } from "@/services/api/weatherService";
import MapModal from "@/components/ui/map/MapModal";

const WQIDashboardHero = () => {
    // WQI State (Simulated)
    const [wqi] = useState(84);

    // Location & Weather State
    const [location, setLocation] = useState<{ lat: number; lng: number; name: string } | null>(null);
    const [weather, setWeather] = useState<WeatherData | null>(null);

    // UI State
    const [isLoadingLocation, setIsLoadingLocation] = useState(true); // Start as loading
    const [isMapOpen, setIsMapOpen] = useState(false);

    // Initial Location & Weather Fetch
    useEffect(() => {
        initializeLocation();
    }, []);

    const initializeLocation = async () => {
        setIsLoadingLocation(true);
        try {
            // Attempt Auto-Location via IP first (non-intrusive)
            const ipData = await weatherService.getIpLocation();

            setLocation({
                lat: ipData.lat,
                lng: ipData.lng,
                name: ipData.city
            });

            await fetchWeather(ipData.lat, ipData.lng);
        } catch (error) {
            console.error("Auto-location failed:", error);
            // Fallback to a default only if auto-detection fails entirely
            setLocation({
                lat: 20.5937,
                lng: 78.9629,
                name: "India (Default)"
            });
            await fetchWeather(20.5937, 78.9629);
        } finally {
            setIsLoadingLocation(false);
        }
    };

    const fetchWeather = async (lat: number, lng: number) => {
        const data = await weatherService.getWeather(lat, lng);
        setWeather(data);
    };

    const handleLocateMe = async () => {
        setIsLoadingLocation(true);

        const updateLocation = async (lat: number, lng: number, name?: string) => {
            // Get City Name if not provided
            const cityName = name || await weatherService.getCityName(lat, lng);

            // Update State
            setLocation({
                lat,
                lng,
                name: cityName
            });

            // Fetch new weather
            await fetchWeather(lat, lng);

            setIsLoadingLocation(false);
            setIsMapOpen(true);
        };

        // Try GPS first
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    await updateLocation(position.coords.latitude, position.coords.longitude);
                },
                async (error) => {
                    console.warn("GPS failed, trying IP location...", error);
                    try {
                        // Fallback to IP Geolocation
                        const ipData = await weatherService.getIpLocation();
                        await updateLocation(ipData.lat, ipData.lng, ipData.city);
                    } catch (ipError) {
                        console.error("All location methods failed", ipError);
                        setIsLoadingLocation(false);
                        // Show specific error message based on original GPS error
                        let msg = "Could not retrieve your location.";
                        if (error.code === 1) msg += " Permission denied. Please enable location access in your browser settings.";
                        else if (error.code === 2 || error.code === 3) msg += " Position unavailable or timeout.";

                        alert(msg);
                    }
                },
                { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
            );
        } else {
            // No Geolocation support, try IP directly
            try {
                const ipData = await weatherService.getIpLocation();
                await updateLocation(ipData.lat, ipData.lng, ipData.city);
            } catch (e) {
                setIsLoadingLocation(false);
                alert("Geolocation is not supported by your browser and IP detection failed.");
            }
        }
    };

    // Determine status and assets based on WQI
    const getStatus = (value: number) => {
        if (value >= 80) return {
            label: "Good",
            color: "text-emerald-400",
            bg: "bg-emerald-500",
            gradient: "from-emerald-400 to-teal-600",
            image: BoyHealthy,
            message: "Water is safe for consumption. Stay hydrated!"
        };
        if (value >= 50) return {
            label: "Moderate",
            color: "text-amber-400",
            bg: "bg-amber-500",
            gradient: "from-amber-400 to-orange-500",
            image: BoyModerate,
            message: "Water quality is acceptable but caution is advised."
        };
        return {
            label: "Hazardous",
            color: "text-rose-400",
            bg: "bg-rose-500",
            gradient: "from-rose-400 to-red-600",
            image: BoyIll,
            message: "Critical Contamination! Do not consume without treatment."
        };
    };

    const status = getStatus(wqi);

    return (
        <div className="relative w-full max-w-5xl mx-auto pt-28 pb-12 px-4 z-10">
            {location && (
                <MapModal
                    isOpen={isMapOpen}
                    onClose={() => setIsMapOpen(false)}
                    lat={location.lat}
                    lng={location.lng}
                    locationName={location.name}
                />
            )}

            {/* Dashboard Card Container */}
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100 p-6 md:p-8 relative">


                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/5 rounded-full blur-[80px] pointer-events-none" />

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 relative z-10">
                    <div className="space-y-1">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            Real-time Water Quality Index (WQI)
                            <Info className="w-4 h-4 text-slate-400 cursor-help" />
                        </h2>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">

                            <span
                                onClick={() => location && setIsMapOpen(true)}
                                className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer border-b border-dashed border-slate-300 dark:border-slate-600 pb-0.5"

                            >
                                <MapPin className="w-4 h-4" />
                                {location ? location.name : "Locating..."}
                            </span>
                            <span className="hidden leading-none md:inline">•</span>
                            <span>Last Updated: Today 10:45 AM</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleLocateMe}
                            disabled={isLoadingLocation}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-600/20 hover:bg-blue-100 dark:hover:bg-blue-600/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 rounded-full text-sm font-medium transition-all group disabled:opacity-50"

                        >
                            {isLoadingLocation ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <MapPin className="w-4 h-4 group-hover:animate-bounce" />
                            )}
                            {isLoadingLocation ? "Locating..." : "Locate me"}
                        </button>
                        <button className="p-2.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors">
                            <Heart className="w-5 h-5 text-slate-400 hover:text-rose-500 transition-colors" />
                        </button>
                        <button className="p-2.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors">
                            <Share2 className="w-5 h-5 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" />
                        </button>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end relative z-10">

                    {/* Left: Score & Status */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center gap-8">
                            {/* Score Big Number */}
                            <div className="flex flex-col">
                                <div className="flex items-baseline gap-2">
                                    <span className={cn("w-3 h-3 rounded-full animate-pulse", status.bg)} />
                                    <span className="text-sm font-medium text-slate-500 dark:text-slate-300">Live WQI</span>

                                </div>
                                <div className={cn("text-[8rem] leading-none font-bold bg-clip-text text-transparent bg-gradient-to-br tracking-tighter transition-all duration-500", status.gradient)}>
                                    {wqi}
                                </div>
                                <span className="text-sm text-slate-500 pl-2">Scale: 0-100 (Higher is Better)</span>
                            </div>

                            {/* Status Box */}
                            <div className={cn("border rounded-2xl p-4 px-6 self-center transition-all duration-500 bg-slate-50 dark:bg-white/5", `border-${status.color}/20`)}>

                                <p className={cn("text-sm mb-1 opacity-80", status.color)}>Water Quality is</p>
                                <p className={cn("text-3xl font-bold", status.color)}>{status.label}</p>
                            </div>
                        </div>

                        {/* Parameters Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: "pH Level", value: "7.2", unit: "pH", icon: <Droplets className="w-4 h-4" /> },
                                { label: "TDS", value: "150", unit: "mg/L", icon: <Waves className="w-4 h-4" /> },
                                { label: "Turbidity", value: "2.1", unit: "NTU", icon: <Wind className="w-4 h-4" /> },
                                { label: "Dissolved O2", value: "6.5", unit: "mg/L", icon: <ActivityIcon className="w-4 h-4" /> },
                            ].map((param, i) => (
                                <div key={i} className="bg-slate-50 dark:bg-white/5 rounded-xl p-3 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 transition-colors">
                                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs mb-1">

                                        {param.icon} {param.label}
                                    </div>
                                    <div className="text-lg font-semibold text-slate-900 dark:text-slate-200">
                                        {param.value} <span className="text-xs font-normal text-slate-500">{param.unit}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Scale Bar */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-medium text-slate-400 uppercase tracking-wider">
                                <span>Hazardous</span>
                                <span>Poor</span>
                                <span>Moderate</span>
                                <span>Good</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-slate-800 relative overflow-hidden">
                                <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-red-500 via-yellow-500 to-emerald-500 opacity-30" />
                                {/* Indicator Dot */}
                                <div
                                    className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-1000 ease-out"
                                    style={{ left: `${wqi}%` }}
                                />
                            </div>
                            <p className="text-xs text-center text-slate-500 pt-1">{status.message}</p>
                        </div>
                    </div>

                    {/* Right: Character & Weather */}
                    <div className="flex flex-col justify-end h-full">
                        {/* Dynamic Character */}
                        <div className="relative h-48 w-full flex justify-center items-end mb-4 animate-in fade-in zoom-in duration-700">
                            <img
                                src={status.image}
                                alt={`Boy status: ${status.label}`}
                                className="h-full object-contain drop-shadow-2xl filter brightness-110"
                            />
                        </div>

                        {/* Weather Widget */}
                        <div className="bg-gradient-to-br from-slate-50 to-white/0 dark:from-white/5 dark:to-white/0 border border-slate-200 dark:border-white/5 rounded-2xl p-6 relative group overflow-hidden">

                            <div className="absolute top-0 right-0 p-4 opacity-50">
                                <CloudSun className="w-16 h-16 text-amber-400" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                                        <Thermometer className="w-6 h-6 text-blue-400" />
                                    </div>
                                    <div>
                                        <div className="text-3xl font-bold">{weather ? `${weather.temperature}°C` : "--"}</div>
                                        <div className="text-sm text-slate-500 dark:text-slate-400">{weather ? weather.condition : "Loading..."}</div>

                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="space-y-1">
                                        <p className="text-slate-500 flex items-center gap-1">
                                            <Droplets className="w-3 h-3" /> Humidity
                                        </p>
                                        <p className="font-semibold">{weather ? `${weather.humidity}%` : "--"}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-slate-500 flex items-center gap-1">
                                            <Wind className="w-3 h-3" /> Wind
                                        </p>
                                        <p className="font-semibold">{weather ? `${weather.windSpeed} km/h` : "--"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

// Helper component for icon
const ActivityIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
);

export default WQIDashboardHero;
