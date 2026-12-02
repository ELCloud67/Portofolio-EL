import app from "./app.js";
import db from "./config/database.js";
import {
  ensurePortfolioSchema,
  seedPortfolioIfEmpty,
} from "./models/portfolio.model.js";

// 1) Pastikan tabel portfolio ada
// 2) Isi data contoh jika database masih kosong
ensurePortfolioSchema();
seedPortfolioIfEmpty();

// app.js memuat .env lebih dulu, jadi PORT di sini sudah terisi dari file itu.
const port = Number(process.env.PORT) || 5001;

const server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log("Public : GET /api/portfolio");
  console.log("Admin  : GET /api/portfolio/summary (butuh login)");
});

let isShuttingDown = false;

function shutdown(signal, exitCode = 0) {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  console.log(`${signal} received. Shutting down...`);

  server.close(() => {
    db.close();
    console.log("Database connection closed");
    process.exit(exitCode);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGQUIT", () => shutdown("SIGQUIT"));

process.on("uncaughtException", (error) => {
  console.error(error);
  shutdown("uncaughtException", 1);
});

process.on("unhandledRejection", (reason) => {
  console.error(reason);
  shutdown("unhandledRejection", 1);
});
