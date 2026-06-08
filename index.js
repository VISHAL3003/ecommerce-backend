const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
dotenv.config({ path: ".env" });
const routes = require("./routes");
const models = require("./models");

const logger = require("morgan");

const app = express();
app.use(require("./utils/response/responseHandler"));

app.use(logger("dev"));

const http = require("http").createServer(app);

const corsOptions = { origin: process.env.ALLOW_ORIGIN };
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const uploadsPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}
app.use("/uploads", express.static(uploadsPath));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

function name() {
  console.log("Router is working");
}

if (process.env.NODE_ENV !== "test") {
  // models.sequelize
  //   .sync({ alter: true })
  //   .then(() => {})
  //   .finally(() => {
  //     app.use("/api", routes);
  //     name();
  //   });
  app.use("/api", routes);

  http.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
  });
} else {
  module.exports = app;
}
