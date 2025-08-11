const express = require("express");
const router = express.Router();
const Service = require("../models/Service");

// GET - Отримати всі послуги
router.get("/", async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - Отримати послугу за ID
router.get("/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (service) {
      res.json(service);
    } else {
      res.status(404).json({ message: "Service not found" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Створити нову послугу
router.post("/", async (req, res) => {
  try {
    const service = new Service(req.body);
    const newService = await service.save();
    res.status(201).json(newService);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - Оновити існуючу послугу
router.put("/:id", async (req, res) => {
  try {
    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!updatedService) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(updatedService);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.patch("/reorder", async (req, res) => {
  try {
    const updates = req.body; 
    
    const updatePromises = updates.map(({ id, order }) =>
      Service.findByIdAndUpdate(id, { order })
    );

    await Promise.all(updatePromises);

    res.json({ message: "Порядок оновлено успішно" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Видалити послугу
router.delete("/:id", async (req, res) => {
  try {
    const deletedService = await Service.findByIdAndDelete(req.params.id);
    if (!deletedService) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.status(200).json({ message: "Service deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
