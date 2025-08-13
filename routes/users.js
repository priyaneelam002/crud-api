const express = require("express");
const User = require("../models/user");

const router = express.Router();

// GET all users
router.get("/", async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({ requestTime: req.requestTime, data: users });
  } catch (err) {
    next(err);
  }
});

// POST new user
router.post("/", async (req, res, next) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
