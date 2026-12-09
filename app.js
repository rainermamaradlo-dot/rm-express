require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDatabase = require("./config/database");
const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const authRoutes = require("./routes/authRoutes");
const notFound = require("./middleware/notFound");
const { requireLogin } = require("./middleware/auth");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

if (process.env.NODE_ENV === "production" && (!process.env.AUTH_SECRET || !process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD)) {
  throw new Error("Set AUTH_SECRET, ADMIN_USERNAME, and ADMIN_PASSWORD in production.");
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/auth", authRoutes);
app.use("/api", requireLogin, studentRoutes);
app.use("/api", requireLogin, teacherRoutes);

app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));
app.get("/home", (req, res) => res.send("Welcome"));
app.use(notFound);

async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => console.log(`Server is listening on port ${PORT} http://localhost:${PORT}`));
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exitCode = 1;
  }
}

startServer();
