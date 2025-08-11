require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const cloudinary = require("cloudinary").v2;

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

const authRoutes = require("./routes/authRoutes");
app.use("/api/login", authRoutes);

const contactInfosRoutes = require("./routes/contactInfosRoutes");
app.use("/api/contact-infos", contactInfosRoutes);

const bannerRoutes = require("./routes/bannerRoutes");
app.use("/api/banner", bannerRoutes);

const aboutUsRoutes = require("./routes/aboutUsRoutes");
app.use("/api/about-us", aboutUsRoutes);

const servicesRoutes = require("./routes/servicesRoutes");
app.use("/api/services", servicesRoutes);

const teamMembersRoutes = require('./routes/teamMembersRoutes');
app.use("/api/team-members", teamMembersRoutes);

const faqRoutes = require("./routes/faqRoutes");
app.use("/api/faq", faqRoutes);

const testimonialsRoutes = require("./routes/testimonialsRoutes");
app.use("/api/testimonials", testimonialsRoutes);


mongoose
.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});


// DELETE image endpoint
app.post("/delete-image", async (req, res) => {
  const { publicId } = req.body;

  if (!publicId) {
    return res.status(400).json({ message: "No publicId provided" });
  }

  try {
    const response = await cloudinary.uploader.destroy(publicId);
    console.log("Cloudinary response:", response); // Логування відповіді
    if (response.result === "ok") {
      console.log("Image deleted successfully from Cloudinary");
      res.status(200).json({ message: "Image deleted successfully" });
    } else {
      console.error("Failed to delete image from Cloudinary", response);
      res
        .status(500)
        .json({ message: "Failed to delete image from Cloudinary", response });
    }
  } catch (error) {
    console.error("Failed to delete image:", error);
    res
      .status(500)
      .json({ message: "Failed to delete image", error: error.message });
  }
});

// Запуск серверу
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
