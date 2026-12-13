import express from "express";
const router = express.Router();
import { getCars, createCar } from "../controllers/carController.js";
import { protect } from "../middlewares/authMiddleware.js";
import upload from "../middlewares/multer.js";

router.route("/").get(getCars).post(protect, upload.array("images", 10), createCar);

export default router;
