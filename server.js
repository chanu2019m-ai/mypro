const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Sample data
let name = "Chanumi Malinsa";
let batch = "24.3";
// Route to return students
app.get("/", (req, res) => {    
  res.json({ message: "Hello, World!" });
});

// Start server
app.listen(port, () => {
  console.log(`Server started At port ${port}`);
  console.log('')
});