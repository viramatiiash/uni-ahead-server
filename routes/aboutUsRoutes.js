const express = require("express");
const router = express.Router();
const AboutUs = require("../models/AboutUs");

// GET - отримати AboutUs
router.get("/", async (req, res) => {
  try {
    const data = await AboutUs.findOne();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - створити новий AboutUs запис
router.post("/", async (req, res) => {
  try {
    const newData = new AboutUs(req.body);
    const saved = await newData.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - оновити AboutUs
router.put("/:id", async (req, res) => {
  try {
    const updated = await AboutUs.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
