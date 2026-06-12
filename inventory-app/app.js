const express = require("express");
const path = require("path");

const categoryRoutes = require("./routes/categoryRoutes");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend/dist")));

// ─── API ROUTES ───────────────────────────────────────────────────
app.use("/api/categories", categoryRoutes);
app.use("/api/items", itemRoutes);

// ─── SPA fallback ─────────────────────────────────────────────────
app.get(/(.*)/, (req, res) => res.sendFile(path.join(__dirname, "frontend/dist/index.html")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🎸 GearVault running on http://localhost:${PORT}`));
