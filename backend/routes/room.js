import express from "express";
import Room from "../models/room.js";
import mongoose from "mongoose";

const router = express.Router();

// GET /rooms
router.get("/", async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
});

// POST /rooms
router.post("/", async (req, res) => {
  try {
    const { name, type, price } = req.body;
    const room = new Room({ name, type, price });
    await room.save();
    res.status(201).json(room);
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ errors: messages });
    }
    res.status(500).json({ error: err.message });
  }
});

// DELETE /rooms/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid room ID format" });
    }

    const deleted = await Room.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Room not found" });
    res.json({ message: "Room deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;