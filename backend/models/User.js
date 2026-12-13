import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"], // simplified for car rental website
      default: "user",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    phone: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    // Car-related fields for car rental website
    favoriteCars: [{ type: mongoose.Schema.Types.ObjectId, ref: "Car" }],
    carBookings: [{ type: mongoose.Schema.Types.ObjectId, ref: "CarBooking" }],
    // Optional: cars owned by the user (for car owners who rent out their cars)
    ownedCars: [{ type: mongoose.Schema.Types.ObjectId, ref: "Car" }],
  },
  {
    timestamps: true,
  }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model("User", userSchema);

export default User;
