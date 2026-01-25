import express from "express";
import { getAllMovies, getMovieById } from "../Api.js";

const router = express.Router();

router.get("/", async (req, res, next) => { 
  try {
    const movies = await getAllMovies();
    res.render("movies", { movies });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => { 
  const { id } = req.params;
  try {
    const movie = await getMovieById(id);
    if (!movie) return res.status(404).render("404");
    res.render("movie", { movie });
  } catch (error) {
    next(error);
  }
});

export default router;
