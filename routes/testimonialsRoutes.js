const express = require("express");
const router = express.Router();
const Testimonial = require("../models/Testimonial");

// GET
router.get("/", async (req, res) => {
  try {
    const data = await Testimonial.find().sort({ order: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const lastTestimonial = await Testimonial.findOne().sort("-order");
    const nextOrder = lastTestimonial ? lastTestimonial.order + 1 : 1;

    const newData = new Testimonial({
      ...req.body,
      order: nextOrder,
    });

    const saved = await newData.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT
router.put("/:id", async (req, res) => {
  try {
    const updated = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH - оновити порядок кількох Testimonials
router.patch("/reorder", async (req, res) => {
  try {
    const updates = req.body;

    const updatePromises = updates.map(({ id, order }) =>
      Testimonial.findByIdAndUpdate(id, { order })
    );

    await Promise.all(updatePromises);

    res.json({ message: "Порядок оновлено успішно" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Видалити Testimonial
router.delete("/:id", async (req, res) => {
  try {
    const deletedTestimonial = await Testimonial.findByIdAndDelete(
      req.params.id
    );
    if (!deletedTestimonial) {
      return res.status(404).json({ message: "Testimonial not found" });
    }
    res.status(200).json({ message: "Testimonial deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
