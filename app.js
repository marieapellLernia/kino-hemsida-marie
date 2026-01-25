import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import moviesRoutes from "./routes/movies.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.use("/movies", moviesRoutes);

app.use((req, res) => {
  res.status(404).render("404");
});

export default app;
