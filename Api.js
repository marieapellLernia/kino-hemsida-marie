import fetch from "node-fetch";
import { renderMarkdown } from "./utils/markdown.js";

const API_BASE = "https://plankton-app-xhkom.ondigitalocean.app/api/movies";


export async function getAllMovies() {
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error("Failed to fetch all movies");

    const data = await res.json();
    return data.data.map(movie => ({
      id: movie.id,
      title: movie.attributes.title,
      description: renderMarkdown(movie.attributes.intro),
      image: movie.attributes.image?.url || null,
      imdbId: movie.attributes.imdbId || null
    }));
  } catch (error) {
    console.error("Fel vid hämtning av alla filmer:", error.message);
    return [];
  }
}

export async function getMovieById(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) return null; 

    const data = await res.json();
    if (!data.data) return null;

    return {
      id: data.data.id,
      title: data.data.attributes.title,
      description: renderMarkdown(data.data.attributes.intro),
      image: data.data.attributes.image?.url || null,
      imdbId: data.data.attributes.imdbId || null
    };
  } catch (error) {
    console.error("Fel vid hämtning av enskild film:", error.message);
    return null;
  }
}


