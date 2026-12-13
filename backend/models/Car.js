import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    city_mpg: { type: Number, required: true },
    class: { type: String, required: true },
    combination_mpg: { type: Number, required: true },
    cylinders: { type: Number, required: true },
    displacement: { type: Number, required: true },
    drive: { type: String, required: true },
    fuel_type: { type: String, required: true },
    highway_mpg: { type: Number, required: true },
    make: { type: String, required: true, index: true },
    model: { type: String, required: true, index: true },
    transmission: { type: String, required: true },
    year: { type: Number, required: true, index: true },
    price: { type: Number, required: true }, // Price in Indian Rupees (₹)
    images: { type: [String], default: [] }, // Cloudinary image URLs
  },
  {
    timestamps: true,
  }
);

carSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

carSchema.set("toJSON", {
  virtuals: true,
});

const Car = mongoose.model("Car", carSchema);

export default Car;
