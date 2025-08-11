const express = require("express");
const router = express.Router();
const ContactInfos = require("../models/ContactInfos");

router.get("/", async (req, res) => {
  try {
    const data = await ContactInfos.findOne();
    res.json(data);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const data = new ContactInfos(req.body);
    const saved = await data.save();
    res.status(201).json(saved);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.put("/", async (req, res) => {
  try {
    const existing = await ContactInfos.findOne();

    if (!existing) {
      return res
        .status(404)
        .json({ message: "Контактна інформація не знайдена" });
    }

    const updated = await ContactInfos.findByIdAndUpdate(
      existing._id,
      req.body,
      {
        new: true,
      }
    );

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
