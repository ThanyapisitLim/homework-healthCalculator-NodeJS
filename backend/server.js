const express = require("express");
const cors = require('cors');  
const bodyParser = require("body-parser");
const HealthCalculator = require('./HealthCalculator.js');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/bmi", (req, res) => {
  try {
    const { weight, height } = req.body;
    const clac = new HealthCalculator(weight, height);
    const bmi = clac.calcBMI();
    res.json({ bmi: bmi.toFixed(2) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/bmr", (req, res) => {
  try {
    const { weight, height, age, gender } = req.body;
    const clac = new HealthCalculator(weight, height, age, gender);
    const bmr = clac.calcBMR();
    res.json({ bmr: Math.round(bmr) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));