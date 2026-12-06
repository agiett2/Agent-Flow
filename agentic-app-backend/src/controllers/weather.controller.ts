import type { Request, Response } from "express";
import { WeatherService } from "../services/weather.service.ts";

export class WeatherController {
  static async getWeatherData(req: Request, res: Response) {
    try {
      const { q } = req.query;
      if (typeof q !== "string" || !q.trim()) {
        return res
          .status(400)
          .json({ success: false, message: 'Query parameter "q" is required' });
      }

      if (q.length > 100) {
        return res
          .status(400)
          .json({ success: false, message: 'Query parameter "q" is too long' });
      }

      const data = await WeatherService.fetchWeatherData(q.trim());
      res.json({ success: true, data });
    } catch {
      console.error("The weather provider request failed");
      res
        .status(500)
        .json({ success: false, message: "Unable to fetch weather data" });
    }
  }
}
