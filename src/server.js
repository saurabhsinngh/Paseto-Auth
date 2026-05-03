require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");

const { connectDatabase } = require("./config/database");
const routes = require("./routes");
const { notFoundHandler, errorHandler } = require("./middlewares/error.middleware");

const PORT = process.env.PORT || 4000;
const app = express();

app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.status(200).json({ success: true, message: "Service is healthy" });
});

app.use("/api/v1", routes);

app.use(notFoundHandler);
app.use(errorHandler);

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
  });
