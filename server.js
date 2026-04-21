const express = require("express");
const path = require("path");

const app = express();

const API_KEY = "AIzaSyAB1Or6WGOPPeERfuatVGT5Y30THQ9pxjM";

app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());

let favorites = [];

/* ===== ПОИСК ===== */
app.get("/search", async (req, res) => {
  const q = req.query.q;

  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${q}&key=${API_KEY}&maxResults=50`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data.items || []);
  } catch (e) {
    res.status(500).json([]);
  }
});

/* ===== ИЗБРАННОЕ (СЕРВЕР) ===== */
app.get("/favorites", (req, res) => {
  res.json(favorites);
});

app.post("/favorites", (req, res) => {
  favorites = req.body;
  res.json({ ok: true });
});

/* ===== ЗАПУСК ===== */
app.listen(3000, () => {
  console.log("🎤 Karaoke App работает http://localhost:3000");
});