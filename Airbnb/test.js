require("dotenv").config();
const mongoose = require("mongoose");

console.log("DB =", process.env.ATLASDB_URL);

mongoose.connect(process.env.ATLASDB_URL)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ MongoDB error:", err);
    process.exit(1);
  });
