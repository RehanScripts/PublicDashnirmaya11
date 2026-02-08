/**
 * Weather Service using Open-Meteo API (Free, No Key required)
 */

export interface WeatherData {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
}

export const weatherService = {
    async getWeather(lat: number, lon: number): Promise<WeatherData> {
        try {
            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
            );
            const data = await response.json();

            const current = data.current;

            return {
                temperature: current.temperature_2m,
                condition: getWeatherCondition(current.weather_code),
                humidity: current.relative_humidity_2m,
                windSpeed: current.wind_speed_10m
            };
        } catch (error) {
            console.error("Failed to fetch weather:", error);
            // Fallback
            return {
                temperature: 28,
                condition: "Clear Sky",
                humidity: 65,
                windSpeed: 12
            };
        }
    },

    async getCityName(lat: number, lon: number): Promise<string> {
        try {
            const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
            const data = await response.json();
            return `${data.city || data.locality}, ${data.principalSubdivision}`;
        } catch (error) {
            return "Unknown Location";
        }
    },

    async getIpLocation(): Promise<{ lat: number; lng: number; city: string }> {
        try {
            const response = await fetch('https://ipapi.co/json/');
            const data = await response.json();
            return {
                lat: data.latitude,
                lng: data.longitude,
                city: `${data.city}, ${data.region}`
            };
        } catch (error) {
            console.error("IP Geolocation failed:", error);
            throw new Error("Could not detect location via IP");
        }
    }
};

function getWeatherCondition(code: number): string {
    // WMO Weather interpretation codes (https://open-meteo.com/en/docs)
    if (code === 0) return "Clear Sky";
    if (code >= 1 && code <= 3) return "Partly Cloudy";
    if (code >= 45 && code <= 48) return "Foggy";
    if (code >= 51 && code <= 55) return "Drizzle";
    if (code >= 61 && code <= 67) return "Rainy";
    if (code >= 71 && code <= 77) return "Snowy";
    if (code >= 80 && code <= 82) return "Showers";
    if (code >= 95 && code <= 99) return "Thunderstorm";
    return "Clear Sky";
}
