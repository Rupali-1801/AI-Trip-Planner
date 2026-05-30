const express = require("express");
const cors = require("cors");

// app create
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// 🔹 Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 🔹 Booking API (SMS trigger ke liye)
app.post("/send-booking", async (req, res) => {
  const { name, phone, hotel } = req.body;

  if (!name || !phone || !hotel) {
    return res.status(400).json({
      success: false,
      message: "Missing fields",
    });
  }

  try {
    console.log("Booking Request:");
    console.log("Name:", name);
    console.log("Phone:", phone);
    console.log("Hotel:", hotel);

    // 👉 Yaha pe baad me SMS API integrate karenge (Fast2SMS etc.)

    res.json({
      success: true,
      message: "Booking request received (SMS will be sent)",
    });
  } catch (error) {
    console.error("Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});