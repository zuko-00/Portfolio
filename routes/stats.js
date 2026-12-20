const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// "today" follows Indian time (IST)
function todayIST() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

// reuse one connection (important on Vercel serverless)
let connPromise = null;
mongoose.connection.on("disconnected", () => {
  connPromise = null;
});

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI or MONGO_URI environment variable is not configured");
  }
  if (mongoose.connection.readyState === 1) return;
  if (!connPromise) {
    connPromise = mongoose
      .connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
      .catch((err) => {
        connPromise = null;
        throw err;
      });
  }
  await connPromise;
}

const Visit =
  mongoose.models.Visit ||
  mongoose.model(
    "Visit",
    new mongoose.Schema({
      date: { type: String, unique: true }, // "YYYY-MM-DD"
      count: { type: Number, default: 0 },
    })
  );

async function getStats() {
  const [todayDoc, agg] = await Promise.all([
    Visit.findOne({ date: todayIST() }),
    Visit.aggregate([{ $group: { _id: null, total: { $sum: "$count" } } }]),
  ]);
  return { total: agg[0]?.total || 0, today: todayDoc?.count || 0 };
}

// count a visit
router.post("/api/visit", async (req, res) => {
  try {
    await connectDB();
    await Visit.findOneAndUpdate(
      { date: todayIST() },
      { $inc: { count: 1 } },
      { upsert: true }
    );
    res.json(await getStats());
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "stats unavailable" });
  }
});

// read the numbers (no counting)
router.get("/api/stats", async (req, res) => {
  try {
    await connectDB();
    res.json(await getStats());
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "stats unavailable" });
  }
});

module.exports = router;