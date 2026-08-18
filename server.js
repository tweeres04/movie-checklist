const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(process.env.DATA_DIR || __dirname, "checks.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/checks", (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    res.json(JSON.parse(data));
  } catch {
    res.json({});
  }
});

app.put("/api/checks", (req, res) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(req.body || {}, null, 2));
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, () => console.log(`Movie checklist on :${PORT}`));
