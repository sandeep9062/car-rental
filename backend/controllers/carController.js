import asyncHandler from "express-async-handler";
import Car from "../models/Car.js";

// @desc    Get all cars
// @route   GET /api/cars
// @access  Public
const getCars = asyncHandler(async (req, res) => {
  const { make, year, model, limit, fuel_type } = req.query;

  const query = {};

  if (make) {
    query.make = { $regex: make, $options: "i" };
  }

  if (year) {
    query.year = Number(year);
  }

  if (model) {
    query.model = { $regex: model, $options: "i" };
  }

  if (fuel_type) {
    query.fuel_type = { $regex: fuel_type, $options: "i" };
  }

  let carsQuery = Car.find(query);

  if (limit) {
    carsQuery = carsQuery.limit(Number(limit));
  }

  const cars = await carsQuery;

  let message = "";
  if (cars.length === 0) {
    message = "No cars found matching your criteria.";
  }

  res.json({ cars, message });
});

// @desc    Create a new car
// @route   POST /api/cars
// @access  Private (logged in users)
const createCar = asyncHandler(async (req, res) => {
  const {
    city_mpg,
    class: carClass,
    combination_mpg,
    cylinders,
    displacement,
    drive,
    fuel_type,
    highway_mpg,
    make,
    model,
    price,
    transmission,
    year,
  } = req.body;

  // Collect uploaded image URLs (Cloudinary paths from multer)
  const imageUrls = [];
  if (req.files && req.files.images) {
    const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];
    for (const file of files) {
      if (file.path) imageUrls.push(file.path);
    }
  }

  // Basic validation
  if (
    city_mpg === undefined || city_mpg === null ||
    !carClass ||
    combination_mpg === undefined || combination_mpg === null ||
    cylinders === undefined || cylinders === null ||
    displacement === undefined || displacement === null ||
    !drive ||
    !fuel_type ||
    highway_mpg === undefined || highway_mpg === null ||
    !make ||
    !model ||
    price === undefined || price === null ||
    !transmission ||
    year === undefined || year === null
  ) {
    res.status(400);
    throw new Error("Please fill in all required fields");
  }

  const car = await Car.create({
    city_mpg: Number(city_mpg),
    class: carClass,
    combination_mpg: Number(combination_mpg),
    cylinders: Number(cylinders),
    displacement: Number(displacement),
    drive,
    fuel_type,
    highway_mpg: Number(highway_mpg),
    make,
    model,
    price: Number(price),
    transmission,
    year: Number(year),
    images: imageUrls,
  });

  res.status(201).json({
    car,
    message: "Car added successfully",
  });
});

export { getCars, createCar };
