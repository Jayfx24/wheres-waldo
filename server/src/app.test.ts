import express, { type Express } from "express";
import request from "supertest";
import router from "./router.ts";
import { prisma } from "./lib/prisma.ts";
// import main from "./script.temp.ts";
import { seed } from "./script.temp.ts";

import { describe, beforeEach, it, expect, beforeAll } from "vitest";
import { gameService } from "./service.ts";
import type {
  EndGamePayload,
  ScenePayload,
  SceneWithCharacterAndTimerPayload,
} from "@waldo/shared";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/", router);

describe("Game API integration tests", () => {
  beforeEach(async () => {
    await prisma.$transaction([
      prisma.characterFound.deleteMany(),
      prisma.timer.deleteMany(),
      prisma.character.deleteMany(),
      prisma.scene.deleteMany(),
    ]);

    await seed(); //seed
  });

  it("POST scenes/:id/:characterId with valid payload but incorrect coordinates", async () => {
    const scene = await prisma.scene.findFirstOrThrow();
    const character = await prisma.character.findFirstOrThrow();
    const timer = await gameService.startTimer(scene.id);
    const timerId = timer.id;
    const res = await request(app)
      .post(`/scenes/${scene.id}/game/${character.id}`)
      .send({
        xCor: 0,
        yCor: 0,
        radius: 0,
        timerId,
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
    //  const timer = await gameService.startTimer(scene.id)
    // const timerId = timer.id
    const res = await request(app)
      .post(`/scenes/${scene.id}/game/${character.id}`)
      .send({
        xCor: 0,
        yCor: 0,
      });

    expect(res.status).toBe(400);
  });

  it("POST scenes/:id/:characterId with valid payload and correct coordinate", async () => {
    const scene = await prisma.scene.findFirstOrThrow();
    const character = await prisma.character.findFirstOrThrow({
      omit: { xCor: false, yCor: false },
    });

    const timer = await gameService.startTimer(scene.id);
    const timerId = timer.id;
    const res = await request(app)
      .post(`/scenes/${scene.id}/game/${character.id}`)
      .send({
        xCor: character.xCor,
        yCor: character.yCor,
        radius: 0,
        timerId,
      });

    expect(res.status).toBe(200);
    expect(res.body.data.isCorrect).toBe(true);
  });

  describe("Game-completion integration test", () => {
    it("should complete a game when all characters are found", async () => {
      const scene: ScenePayload = await prisma.scene.findFirstOrThrow();
      const characters = await prisma.character.findMany({
        where: {
          sceneId: scene.id,
        },
        omit: {
          xCor: false,
          yCor: false,
        },
      });

      const startRes = await request(app)
        .get(`/scenes/${scene.id}`)
        .expect(200);
      const startData = startRes.body;
      console.log({ startData });
      const timerId = startData.data.timer.id;

      // first char
      for (const character of characters) {
        await request(app)
          .post(`/scenes/${scene.id}/game/${character?.id}`)
          .send({
            xCor: character.xCor,
            yCor: character.yCor,
            radius: 0,
            timerId,
          });
      }
      const finalRes = await request(app)
        .post(`/scenes/${scene.id}/end/${timerId}`)
        .send({});

      const finalData: EndGamePayload = finalRes.body.data;
      console.log({ finalData });
      expect(finalData.gameOver).toBe(true);
    });

    it("should return false when game is not completed", async () => {
      const scene: ScenePayload = await prisma.scene.findFirstOrThrow();
      const character = await prisma.character.findFirstOrThrow({
        where: {
          sceneId: scene.id,
        },
        omit: {
          xCor: false,
          yCor: false,
        },
      });

      const startRes = await request(app)
        .get(`/scenes/${scene.id}`)
        .expect(200);
      const startData = startRes.body.data;

      console.log({ startData });

      const timerId = startData.timer.id;

      // first char

      await request(app).post(`/scenes/${scene.id}/end/${character.id}`).send({
        xCor: character.xCor,
        yCor: character.yCor,
        radius: 0,
        timerId,
      });

      const finalRes = await request(app)
        .post(`/scenes/${scene.id}/end/${timerId}`)
        .send({});

      const finalData: EndGamePayload = finalRes.body.data;
      console.log({ finalData });
      expect(finalData.gameOver).toBe(false);
    });

    // it("should not record the same character twice", async () => {
    //   const scene: ScenePayload = await prisma.scene.findFirstOrThrow();
    //   const character = await prisma.character.findFirstOrThrow({
    //     where: {
    //       sceneId: scene.id,
    //     },
    //     omit: {
    //       xCor: false,
    //       yCor: false,
    //     },
    //   });

    //   const startRes = await request(app)
    //     .get(`/scenes/${scene.id}`)
    //     .expect(200);
    //   const startData = startRes.body.data;

    //   const timerId = startData.timer.id;

    //   // first char

    //   await request(app).post(`/scenes/${scene.id}/end/${character.id}`).send({
    //     xCor: character.xCor,
    //     yCor: character.yCor,
    //     radius: 0,
    //     timerId,
    //   });

    //   await request(app).post(`/scenes/${scene.id}/end/${character.id}`).send({
    //     xCor: character.xCor,
    //     yCor: character.yCor,
    //     radius: 0,
    //     timerId,
    //   }).expect(404); //express err handler

    //   // const finalRes = await request(app)
    //   //   .post(`/scenes/${scene.id}/end/${timerId}`)
    //   //   .send({});

    //   // const finalData: EndGamePayload = finalRes.body.data;
    //   // console.log({ finalData });
    //   // expect(finalData.gameOver).toBe(false);
    // });

    // start a game
    // send all the appropriate coordinates
  });
});
