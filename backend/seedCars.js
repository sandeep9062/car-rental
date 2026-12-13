import mongoose from "mongoose";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import Car from "./models/Car.js";

dotenv.config();

// Configure Cloudinary (same as multer middleware)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const cars = [
  {
    make: "Toyota",
    model: "Camry",
    year: 2023,
    class: "Sedan",
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive: "FWD",
    cylinders: 4,
    displacement: 2.5,
    city_mpg: 28,
    highway_mpg: 39,
    combination_mpg: 32,
    price: 2500000,
    imageSrc: "https://images.unsplash.com/photo-1617164156507-e3112b7308c4?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Honda",
    model: "Civic",
    year: 2022,
    class: "Sedan",
    fuel_type: "Petrol",
    transmission: "Manual",
    drive: "FWD",
    cylinders: 4,
    displacement: 2.0,
    city_mpg: 30,
    highway_mpg: 38,
    combination_mpg: 33,
    price: 2000000,
    imageSrc: "https://images.unsplash.com/photo-1580489944576-f17205237855?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Tesla",
    model: "Model 3",
    year: 2024,
    class: "Electric",
    fuel_type: "Electric",
    transmission: "Automatic",
    drive: "AWD",
    cylinders: 0,
    displacement: 0,
    city_mpg: 0,
    highway_mpg: 0,
    combination_mpg: 0,
    price: 4500000,
    imageSrc: "https://images.unsplash.com/photo-1560876859-87d4b10a268f?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Ford",
    model: "Mustang",
    year: 2023,
    class: "Coupe",
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive: "RWD",
    cylinders: 8,
    displacement: 5.0,
    city_mpg: 15,
    highway_mpg: 24,
    combination_mpg: 18,
    price: 7500000,
    imageSrc: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "BMW",
    model: "X5",
    year: 2023,
    class: "SUV",
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive: "AWD",
    cylinders: 6,
    displacement: 3.0,
    city_mpg: 21,
    highway_mpg: 26,
    combination_mpg: 23,
    price: 9000000,
    imageSrc: "https://images.unsplash.com/photo-1555215695-3004980ad98e?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2022,
    class: "Sedan",
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive: "RWD",
    cylinders: 4,
    displacement: 2.0,
    city_mpg: 23,
    highway_mpg: 33,
    combination_mpg: 27,
    price: 6000000,
    imageSrc: "https://images.unsplash.com/photo-1618648130737-c224d319de91?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Audi",
    model: "Q7",
    year: 2023,
    class: "SUV",
    fuel_type: "Diesel",
    transmission: "Automatic",
    drive: "AWD",
    cylinders: 6,
    displacement: 3.0,
    city_mpg: 19,
    highway_mpg: 25,
    combination_mpg: 21,
    price: 8500000,
    imageSrc: "https://images.unsplash.com/photo-1606767310516-2ee4e6745930?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Hyundai",
    model: "Tucson",
    year: 2022,
    class: "SUV",
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive: "FWD",
    cylinders: 4,
    displacement: 2.5,
    city_mpg: 23,
    highway_mpg: 28,
    combination_mpg: 25,
    price: 3000000,
    imageSrc: "https://images.unsplash.com/photo-1564756921088-4abd993c3a9c?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Nissan",
    model: "Altima",
    year: 2023,
    class: "Sedan",
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive: "FWD",
    cylinders: 4,
    displacement: 2.5,
    city_mpg: 27,
    highway_mpg: 37,
    combination_mpg: 31,
    price: 2800000,
    imageSrc: "https://images.unsplash.com/photo-1605580613198-2899b0e63a29?auto=format&fit=crop&w=800&q=80",
  },
  {
    make: "Chevrolet",
    model: "Corvette",
    year: 2024,
    class: "Sports",
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive: "RWD",
    cylinders: 8,
    displacement: 6.2,
    city_mpg: 15,
    highway_mpg: 27,
    combination_mpg: 19,
    price: 12000000,
    imageSrc: "https://images.unsplash.com/photo-1606767310516-2ee4e6745930?auto=format&fit=crop&w=800&q=80",
  },
];

async function uploadImage(url) {
  try {
    // Cloudinary fetch uploads the remote image and returns a secure URL
    const result = await cloudinary.uploader.upload(url, {
      folder: "CarRental/cars",
      resource_type: "image",
    });
    return result.secure_url;
  } catch (err) {
    console.warn(`⚠️  Cloudinary upload failed for ${url}:`, err.message);
    return url; // fallback to original placeholder URL
  }
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_DB, { dbName: "CarRental" });
    console.log("✅ MONGODB Connected Successfully");

    // Clear existing cars (optional — remove this line if you want to keep existing data)
    await Car.deleteMany({});
    console.log("🗑️  Cleared existing cars");

    const seededCars = [];
    for (const carData of cars) {
      const imageUrl = await uploadImage(carData.imageSrc);
      const car = await Car.create({
        ...carData,
        imageSrc: undefined,
        images: [imageUrl],
      });
      seededCars.push(car);
      console.log(`✅ Added ${car.year} ${car.make} ${car.model}`);
    }

    console.log(`\n🎉 Seeded ${seededCars.length} cars successfully!`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
}

seed();
