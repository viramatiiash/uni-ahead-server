const express = require("express");
const router = express.Router();
const TeamMember = require("../models/TeamMember");

// GET
router.get("/", async (req, res) => {
  try {
    const data = await TeamMember.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const lastMember = await TeamMember.findOne().sort("-order");
    const nextOrder = lastMember ? lastMember.order + 1 : 1;

    const newData = new TeamMember({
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
    const updated = await TeamMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH - оновити порядок кількох TeamMember
router.patch("/reorder", async (req, res) => {
  try {
    const updates = req.body; 
    
    const updatePromises = updates.map(({ id, order }) =>
      TeamMember.findByIdAndUpdate(id, { order })
    );

    await Promise.all(updatePromises);

    res.json({ message: "Порядок оновлено успішно" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Видалити мембера
router.delete("/:id", async (req, res) => {
  try {
    const deletedTeamMember = await TeamMember.findByIdAndDelete(req.params.id);
    if (!deletedTeamMember) {
      return res.status(404).json({ message: "Member not found" });
    }
    res.status(200).json({ message: "Member deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
