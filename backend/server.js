const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

app.get("/api/cpcb", async (req, res) => {
  try {
    const response = await axios.get(
      "https://airquality.cpcb.gov.in/caaqms-dashboard/aqiwebservice/api/aqi/realtime",
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Accept": "application/json",
        },
        timeout: 10000,
      }
    );

    res.json(response.data);

  } catch (error) {
    console.error("ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});