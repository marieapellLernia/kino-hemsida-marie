import request from "supertest";
import app from "../app.js"; 

describe("Filmsidor", () => {
  test("visar rätt titel på filmsida", async () => {
    const res = await request(app).get("/movies/1");
    expect(res.text).toContain("Isle of dogs");
  });

  test("404 för film som inte finns", async () => {
    const res = await request(app).get("/movies/9999");
    expect(res.status).toBe(404);
  });
});
