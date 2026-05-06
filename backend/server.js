console.log("🔥 SERVER FILE IS RUNNING");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});


mongoose.connect("mongodb://127.0.0.1:27017/todo-app")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("MongoDB Error:", err));


const TodoSchema = new mongoose.Schema({
  text: String,
  completed: {
    type: Boolean,
    default: false
  }
});

const Todo = mongoose.model("Todo", TodoSchema);


app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});


app.post("/todos", async (req, res) => {
  const newTodo = new Todo({
    text: req.body.text,
    completed: false
  });

  await newTodo.save();
  res.json(newTodo);
});


app.put("/todos/:id", async (req, res) => {
  try {
    console.log("🔥 PUT RECEIVED:", req.params.id);

    const todo = await Todo.findById(req.params.id);

    console.log("🔥 FOUND TODO:", todo);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found in DB" });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json(todo);
  } catch (err) {
    console.log("❌ ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});


app.delete("/todos/:id", async (req, res) => {
  console.log("🔥 DELETE RECEIVED:", req.params.id);

  await Todo.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted" });
});


app.listen(5000, () =>
  console.log("Server running on port 5000")
);