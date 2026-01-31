const express = require("express");
const jsonServer = require("json-server");
const auth = require("json-server-auth");
const path = require("path");

const server = express();

/* ---------- BODY PARSER ---------- */
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

/* ---------- CORS ---------- */
server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE");
  next();
});

/* ---------- JSON SERVER ---------- */
const router = jsonServer.router(
  path.join(__dirname, "data", "db.json")
);

/* REQUIRED for json-server-auth */
server.db = router.db;

/* defaults (logger, static, etc.) */
server.use(jsonServer.defaults());

/* ---------- AUTH RULES ---------- */
const rules = auth.rewriter({
  //orders: 660, // logged-in users
  //users: 600   // admin only
});

/* ---------- ORDER IS IMPORTANT ---------- */
server.use(rules);   // rewrite permissions
server.use(auth);    // auth middleware
server.use(router);  // actual routes

/* ---------- ROOT ---------- */
server.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "Server running without /api 🚀"
  });
});

/* ---------- SERVER ---------- */
server.listen(8000, () => {
  console.log("Server running at http://localhost:8000");
});
