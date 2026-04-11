const express = require("express");
require("./db/connect");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");
const path = require("path")
const todoRoutes = require("./routes/todo");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/todo", todoRoutes);
app.use("/", authRoutes);
app.get("/", (req, res) => {
  res.redirect("/register");
});

app.listen(3000);