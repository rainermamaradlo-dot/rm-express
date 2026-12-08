const express = require("express");
const crypto = require("crypto");
const { createToken, requireLogin } = require("../middleware/auth");

const router = express.Router();

function safeEqual(actual, expected) {
  const actualHash = crypto.createHash("sha256").update(actual).digest();
  const expectedHash = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(actualHash, expectedHash);
}

router.post("/login", (req, res) => {
  const { username, password } = req.body || {};
  const adminUsername = process.env.ADMIN_USERNAME || "admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin123!";
  if (typeof username !== "string" || typeof password !== "string" || !safeEqual(username, adminUsername) || !safeEqual(password, adminPassword)) {
    return res.status(401).json({ message: "Username or password is incorrect." });
  }

  res.cookie("rm_session", createToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 8 * 60 * 60 * 1000,
  });
  res.json({ message: "Signed in." });
});

router.post("/logout", (req, res) => {
  res.clearCookie("rm_session", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.json({ message: "Signed out." });
});

router.get("/session", requireLogin, (req, res) => res.status(200).json({ authenticated: true }));

module.exports = router;
