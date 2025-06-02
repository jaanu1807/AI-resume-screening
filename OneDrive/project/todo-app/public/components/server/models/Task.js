const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  task: String,
  status: String,
  deadline: Date,
});

module.exports = mongoose.model("Task", TaskSchema);
