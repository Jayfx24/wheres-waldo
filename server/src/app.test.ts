import express, { type Express } from "express";
import request from "supertest";
import router from "./router.ts";
import { prisma } from "./lib/prisma.ts";
// import main from "./script.temp.ts";
import { seed } from "./script.temp.ts";

import { describe, beforeEach, it, expect } from "vitest";
import { gameService } from "./service.ts";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/", router);

describe("Game API integration tests", () => {
  beforeEach(async () => {
    await prisma.$transaction([
      prisma.character.deleteMany(),
      prisma.scene.deleteMany(),
    ]);

    await seed(); //seed
  });

  it("POST scenes/:id/:characterId with valid payload but incorrect coordinates", async () => {
    const scene = await prisma.scene.findFirstOrThrow();
    const character = await prisma.character.findFirstOrThrow();
    const res = await request(app)
      .post(`/scenes/${scene.id}/${character.id}`)
      .send({
        xCor: 0,
        yCor: 0,
        radius: 0,
      });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      success: true,
      data: {
        isCorrect: false,
        message: "Incorrect response",
      },
    });
  });

  it("POST scenes/:id/:characterId with invalid payload", async () => {
    const scene = await prisma.scene.findFirstOrThrow();
    const character = await prisma.character.findFirstOrThrow();
    const res = await request(app)
      .post(`/scenes/${scene.id}/${character.id}`)
      .send({
        xCor: 0,
        yCor: 0,
      });

    expect(res.status).toBe(400);
    
  });

  it("POST scenes/:id/:characterId with valid payload and correct coordinate", async () => {
    const scene = await prisma.scene.findFirstOrThrow();
    const character = await prisma.character.findFirstOrThrow();
    const coors = await gameService.getCoordinates(character.id);
    const res = await request(app)
      .post(`/scenes/${scene.id}/${character.id}`)
      .send({
        xCor: coors?.xCor,
        yCor: coors?.yCor,
        radius: 0,
      });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      success: true,
      data: {
        isCorrect: true,
      },
    });
  });
});
