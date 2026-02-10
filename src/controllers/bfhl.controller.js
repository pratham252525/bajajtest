import { successResponse, errorResponse } from "../utils/response.util.js";
import { validateSingleKey } from "../utils/validation.util.js";
import {
  fibonacciSeries,
  primeNumbers,
  lcmValue,
  hcfValue
} from "../services/math.service.js";
import { askAI } from "../services/ai.service.js";

export const healthCheck = (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL
  });
};

export const bfhlHandler = async (req, res) => {
  try {
    const key = validateSingleKey(req.body);
    if (!key) {
      return res.status(400).json(errorResponse("Exactly one key is required"));
    }

    let data;

    switch (key) {
      case "fibonacci":
        data = fibonacciSeries(req.body[key]);
        break;

      case "prime":
        data = primeNumbers(req.body[key]);
        break;

      case "lcm":
        data = lcmValue(req.body[key]);
        break;

      case "hcf":
        data = hcfValue(req.body[key]);
        break;

      case "AI":
        data = await askAI(req.body[key]);
        break;

      default:
        return res.status(400).json(errorResponse("Invalid key"));
    }

    res.status(200).json(successResponse(data));
  } catch (err) {
    res.status(400).json(errorResponse(err.message));
  }
};
