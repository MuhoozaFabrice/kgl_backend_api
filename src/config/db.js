const mongoose = require("mongoose");

const connectDatabase = async () => {
  const dbUri = process.env.DATABASE_URI;
  if (!dbUri) {
    throw new Error("DATABASE_URI is missing in environment variables.");
  }

  await mongoose.connect(dbUri);
  console.log("Connected to MongoDB");
};

module.exports = connectDatabase;
