import { Collectable } from "./Collectable";
import { listenEvents } from "./eventListeners";
import type { GameObject } from "./GameObject";
import { Goal } from "./Goal";
import { levels } from "./levels";
import { Pigeon } from "./Pigeon";
import { Platform } from "./Platform";
import { Player } from "./Player";
import { Spike } from "./Spike";

export const canvas = document.getElementById("canvas") as HTMLCanvasElement;
if (!canvas) throw new Error("Canvas not found!");

const { innerWidth: w, innerHeight: h } = window;
canvas.width = w;
canvas.height = h;

export const ctx = canvas.getContext("2d")!;
ctx.imageSmoothingEnabled = false;

const goal = new Goal(1100, 100);

export const player = new Player(goal);
export const keys = { left: false, right: false, up: false };

let currentLevel = 5;

let isWin = false;
export const win = () => {
  isWin = true;
  if (levels.length == ++currentLevel) currentLevel = 0;
  loadLevel(currentLevel)
};

export const gameObjects: GameObject[] = [];

export const camera = {
  position: {
    x: 0,
    y: 0
  }
}

export function reset() {
  loadLevel(currentLevel)
}

const pigeon = new Pigeon(goal);

function loadLevel(index: number) {
  const lvl = levels[index];

  gameObjects.splice(0, gameObjects.length, ...lvl.gameObjects);
  gameObjects.forEach(gObj => gObj.disabled = false);

  player.position = { x: 0, y: 0 };
  player.velocity = { x: 0, y: 0 };
  player.collectablesCount = 0;

  pigeon.position = lvl.pigeonStart ? { ...lvl.pigeonStart } : { x: 0, y: -200 };

  goal.x = lvl.goal.x;
  goal.y = lvl.goal.y;
  goal.disabled = true;
  isWin = false;
}

loadLevel(currentLevel);

let lastTime = performance.now();

function animate(now = performance.now()) {
  requestAnimationFrame(animate);

  const delta = (now - lastTime) / 1000; // seconds since last frame
  lastTime = now;

  // Clear the canvas
  ctx.setTransform(1, 0, 0, 1, 0, 0); // reset any previous translation
  ctx.fillStyle = isWin ? 'lightgreen' : 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update camera to follow player
  camera.position.x = -player.position.x + w / 2 - player.width / 2;
  camera.position.y = -player.position.y + h / 2 - player.height / 2 + 100;

  // Apply camera transform
  ctx.setTransform(1, 0, 0, 1, camera.position.x, camera.position.y);

  // Update player
  player.velocity.x = (Number(keys.right) - Number(keys.left)) * 10;
  player.velocity.y += keys.up && player.onGround ? -20 : 0;
  player.update(gameObjects);
  player.updateAnimation(delta);
  player.draw(ctx);

  // Draw platforms
  gameObjects.forEach(p => { p.draw(ctx) });

  pigeon.update(delta);
  pigeon.draw();

  goal.draw(ctx);
}

animate();

listenEvents();