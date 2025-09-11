const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected! DB HOST: ${connection.connection.host}`);
  } catch (err) {
    console.log("MongoDB connection failed");
    process.exit(1);
  }
};

module.exports = connectDB;
