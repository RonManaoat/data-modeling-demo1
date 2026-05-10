const express = require("express");

const router = express.Router();

const User = require("../models/user.model");

const Task = require("../models/task.model");

// =====================================
// CREATE USER
// =====================================

router.post("/create-user", async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,

      email: req.body.email,
    });

    await user.save();

    res.json(user);
  } catch (error) {
    res.status(400).json({
      message: "Validation Error",

      error: error.message,
    });
  }
});

// =====================================
// CREATE TASK
// =====================================

router.post("/create-task", async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,

      description: req.body.description,

      userId: req.body.userId,
    });

    await task.save();

    res.json(task);
  } catch (error) {
    res.status(400).json({
      message: "Validation Error",

      error: error.message,
    });
  }
});

// =====================================
// FETCH USERS
// =====================================

router.get("/users", async (req, res) => {
  const users = await User.find();

  res.json(users);
});

// =====================================
// FETCH TASKS WITH POPULATE
// =====================================

router.get("/tasks", async (req, res) => {
  const tasks = await Task.find()

    .populate("userId");

  res.json(tasks);
});

// =====================================
// UPDATE TASK
// =====================================

router.put("/update-task/:id", async (req, res) => {
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,

    {
      completed: true,
    },

    {
      new: true,
    },
  );

  res.json(updatedTask);
});

// =====================================
// DELETE TASK
// =====================================

router.delete("/delete-task/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);

  res.json({
    message: "Task deleted",
  });
});

module.exports = router;
