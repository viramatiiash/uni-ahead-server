const express = require("express");
const router = express.Router();
const FaqItem = require("../models/FaqItem");

// Створити нове FAQ
router.post("/", async (req, res) => {
  try {
    const lastFaqItem = await FaqItem.findOne().sort("-order");
    const nextOrder = lastFaqItem ? lastFaqItem.order + 1 : 1;

    const newData = new FaqItem({
      ...req.body,
      order: nextOrder,
    });

    const saved = await newData.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Отримати всі FAQ
router.get("/", async (req, res) => {
  try {
    const faqItems = await FaqItem.find().sort({ order: 1 });
    res.json(faqItems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Отримати FAQ за ID
router.get("/:id", async (req, res) => {
  try {
    const faqItem = await FaqItem.findById(req.params.id);
    if (faqItem) {
      res.json(faqItem);
    } else {
      res.status(404).json({ message: "FAQ not found" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Оновити FAQ
router.put("/:id", async (req, res) => {
  try {
    const updatedFaqItem = await FaqItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedFaqItem) {
      return res.status(404).json({ message: "FAQ not found" });
    }
    res.json(updatedFaqItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Видалити FAQ
router.delete("/:id", async (req, res) => {
  try {
    const deletedFaqItem = await FaqItem.findByIdAndDelete(req.params.id);
    if (!deletedFaqItem) {
      return res.status(404).json({ message: "FAQ not found" });
    }

    res.status(200).json({ message: "FAQ deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH - оновити порядок кількох FAQ
router.patch("/reorder", async (req, res) => {
  try {
    const updates = req.body;

    const updatePromises = updates.map(({ id, order }) =>
      FaqItem.findByIdAndUpdate(id, { order })
    );

    await Promise.all(updatePromises);

    res.json({ message: "Порядок оновлено успішно" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
