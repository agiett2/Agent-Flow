export class WeatherService {
    static async fetchWeatherData(location: string) {
        const apiKey = process.env.WEATHER_API_KEY;
        if (!apiKey) {
            throw new Error("WEATHER_API_KEY is required");
        }

        const url = new URL("https://api.weatherapi.com/v1/current.json");
        url.searchParams.set("key", apiKey);
        url.searchParams.set("q", location);
        url.searchParams.set("aqi", "no");

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Weather provider returned status ${response.status}`);
        }
        const data = await response.json();
        return data;
    }
}