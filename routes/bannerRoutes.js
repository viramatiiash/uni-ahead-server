const express = require("express");
const router = express.Router();
const Banner = require("../models/Banner");

// GET - отримати Banner
router.get("/", async (req, res) => {
  try {
    const data = await Banner.findOne();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - створити новий Banner запис
router.post("/", async (req, res) => {
  try {
    const newData = new Banner(req.body);
    const saved = await newData.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.post("/add-photo", async (req, res) => {
  try {
    const { url, publicId } = req.body;

    if (!url || !publicId) {
      return res.status(400).json({ message: "Url and publicId required" });
    }

    let banner = await Banner.findOne();
    if (!banner) {
      banner = new Banner({ photos: [] });
    }

    // Визначаємо order для нового фото (максимум +1)
    const maxOrder = banner.photos.reduce(
      (max, photo) => Math.max(max, photo.order || 0),
      0
    );
    banner.photos.push({ url, publicId, order: maxOrder + 1 });

    await banner.save();
    res.json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT - оновити Banner
router.put("/:id", async (req, res) => {
  try {
    const updated = await Banner.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.patch("/reorder-photos", async (req, res) => {
  try {
    const { orders } = req.body; // [{ publicId, order }, ...]

    if (!Array.isArray(orders)) {
      return res.status(400).json({ message: "Orders must be an array" });
    }

    const banner = await Banner.findOne();
    if (!banner) return res.status(404).json({ message: "Banner not found" });

    // Оновлюємо порядок фото по publicId
    banner.photos = banner.photos.map((photo) => {
      const updated = orders.find((o) => o.publicId === photo.publicId);
      if (updated) photo.order = updated.order;
      return photo;
    });

    await banner.save();
    res.json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;