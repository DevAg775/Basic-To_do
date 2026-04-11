const express = require("express");
const Todo = require("../models/todo");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.render("todo", {
      user: req.user,
      todos
    });
  } catch (error) {
    res.send("Error fetching todos: " + error.message);
  }
});

router.post("/delete/:id", authMiddleware, async (req, res) => {
  try {
    await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    res.redirect("/todo");
  } catch (error) {
    res.send("Error deleting todo: " + error.message);
  }
});

router.post("/toggle/:id", authMiddleware, async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!todo) {
      return res.send("Todo not found");
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.redirect("/todo");
  } catch (error) {
    res.send("Error updating todo: " + error.message);
  }
});

router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.send("Title is required");
    }

    await Todo.create({
      title: title.trim(),
      user: req.user._id
    });

    res.redirect("/todo");
  } catch (error) {
    res.send("Error adding todo: " + error.message);
  }
});


router.get("/edit/:id", authMiddleware, async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!todo) {
      return res.send("Todo not found");
    }

    res.render("edit", { todo });
  } catch (error) {
    res.send("Error loading edit page: " + error.message);
  }
});

router.post("/edit/:id", authMiddleware, async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.send("Title is required");
    }

    await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      {
        title: title.trim()
      }
    );

    res.redirect("/todo");
  } catch (error) {
    res.send("Error updating todo: " + error.message);
  }
});

module.exports = router;