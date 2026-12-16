
const express = require("express");
const Resource = require("../models/Resource");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET all resources (Public)
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find().sort({ dateAdded: -1 });

    res.status(200).json({
      count: resources.length,
      resources
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single resource (Public)
router.get("/:id", async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.status(200).json(resource);
  } catch (error) {
    res.status(400).json({
      message: "Invalid resource ID"
    });
  }
});

// ADD resource (Admin only)
router.post("/", protect, async (req, res) => {
  try {
    const resource = await Resource.create(req.body);

    res.status(201).json({
      message: "Resource added successfully",
      resource
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE resource (Admin only)
router.put("/:id", protect, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.status(200).json({
      message: "Resource updated successfully",
      resource
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE resource (Admin only)
router.delete("/:id", protect, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.status(200).json({
      message: "Resource deleted successfully"
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
