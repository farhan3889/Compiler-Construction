
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const compilerRoutes = require("./routes/compilerRoutes");
const executionRoutes = require("./routes/executionRoutes");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to CodePilot Studio Backend!",
  });
});


app.use("/api/compiler", compilerRoutes);


app.use("/api/execute", executionRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CodePilot Studio Backend running on port ${PORT}`);
});
