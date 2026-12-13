import express from "express";
const router = express.Router();
import { getCars, createCar } from "../controllers/carController.js";
import { protect } from "../middlewares/authMiddleware.js";

router.route("/").get(getCars).post(protect, createCar);

export default router;
