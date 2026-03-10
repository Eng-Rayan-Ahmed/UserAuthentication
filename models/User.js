const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["Admin", "Student", "Security", "Cleaner"],
      default: "Student", // default role
    },
  },
  { timestamps: true } // Taasoo abuuraysa createdAt iyo updatedAt
);

module.exports = mongoose.model("User", userSchema);