import { Platform } from "./Platform";
import { Spike } from "./Spike";
import { Collectable } from "./Collectable";
import { Goal } from "./Goal";
import type { GameObject } from "./GameObject";
import { TextObj } from "./TextObj";
import { MovingPlatform } from "./MovingPlatform";

export type Level = {
  gameObjects: GameObject[];
  goal: Goal;
  pigeonStart?: { x: number; y: number };
};

export const levels: Level[] = [
  // Level 1 – basic ground
  {
    gameObjects: [
      new Platform(-50, 200, 800, 50),
      new TextObj(100, 50, "Presiona A/D o las flechitas para moverte")
    ],
    goal: new Goal(600, 100),
    pigeonStart: { x: NaN, y: NaN },
  },

  // Level 2 – pigeon intro
  {
    gameObjects: [
      new Platform(-50, 200, 800, 50),
      new TextObj(100, 50, "Llega antes que la paloma!")
    ],
    goal: new Goal(600, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 3 – first spikes
  {
    gameObjects: [
      new Platform(-50, 200, 800, 50),
      new Spike(250, 150),
      new Spike(300, 150),
      new TextObj(100, 50, "Usa W/Espacio para saltar")
    ],
    goal: new Goal(600, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 4 – more spikes
  {
    gameObjects: [
      new Platform(-50, 200, 1000, 50),
      new Spike(0, 150),
      new Spike(250, 150),
      new Spike(300, 150),
      new Spike(350, 150),
      new Spike(550, 150),
      new Spike(600, 150),
      new Spike(650, 150),
    ],
    goal: new Goal(900, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 5 – platform challenge
  {
    gameObjects: [
      new Platform(-50, 200, 1000, 50),
      new Platform(300, 50, 200, 20),
      new Platform(100, -100, 200, 20),
      new Platform(300, -250, 200, 20),
      new Platform(500, -250, 20, 500),
      new Platform(100, -250, 20, 200),
    ],
    goal: new Goal(1100, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 6 – collectable
  {
    gameObjects: [
      new Platform(-50, 200, 1100, 50),
      new Collectable(400, 100),
      new TextObj(350, 50, "¿Esto qué es?")
    ],
    goal: new Goal(800, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 7 – collectable
  {
    gameObjects: [
      new Platform(-50, 200, 1100, 50),
      new Collectable(400, 100),
      new Collectable(600, 100),
    ],
    goal: new Goal(800, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 8 – collectable
  { /// How to reference this in the function
    gameObjects: [
      new Platform(-50, 200, 1100, 50),
      new Collectable(1000, 100, function () {
        levels[7].gameObjects.push(new TextObj(800, 0, "<--"))
      })
    ],
    goal: new Goal(0, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 9 – collectable test
  {
    gameObjects: [
      new Platform(-50, 200, 1100, 50),
      ...(Array.from({ length: 9 }, (_, i) =>
        Array.from({ length: 2 }, (_, j) =>
          new Collectable(i * 100 + 100, j * 100)
        ),
      ).flat()),
    ],
    goal: new Goal(0, 100),
    pigeonStart: { x: 0, y: -200 },
  },

  // Level 10 – Moving platform
  {
    gameObjects: [
      new Platform(-50, 200, 250, 50),
      new MovingPlatform(200, -300, 200, 200, 200, 50),
      new Platform(400, -300, 300, 50),
    ],
    goal: new Goal(600, -400),
    pigeonStart: { x: NaN, y: NaN },
  },

  // Level 11 – Moving platform
  {
    gameObjects: [
      new Platform(-50, 200, 250, 50),
      new MovingPlatform(200, 200, 500, 200, 200, 50),
      new Platform(700, 200, 300, 50),
    ],
    goal: new Goal(900, 100),
    pigeonStart: { x: NaN, y: NaN },
  },

  // Level 12 – Platform hell
  {
    gameObjects: [
      new Platform(-50, 200, 250, 50),
      new MovingPlatform(200, -300, 200, 200, 200, 50),
      new MovingPlatform(0, -300, 0, -800, 200, 50),
      new MovingPlatform(200, -1300, 200, -800, 200, 50),
    ],
    goal: new Goal(200, -1600),
    pigeonStart: { x: NaN, y: NaN },
  },
];
