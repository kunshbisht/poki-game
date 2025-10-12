import { Collectable } from "./Collectable";
import { listenEvents } from "./eventListeners";
import type { GameObject } from "./GameObject";
import { Goal } from "./Goal";
import { levels } from "./levels";
import { Pigeon } from "./Pigeon";
import { Player } from "./Player";
import { TextObj } from "./TextObj";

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

levels[7].gameObjects.find(obj => obj instanceof Collectable)!.onCollect = function () {
  gameObjects.push(new TextObj(800, 100, "<--"));
};

let currentLevel = 0;
let isWin = false;

export const win = () => {
  new Audio("/sounds/win.mp3").play();
  isWin = true;
  if (levels.length == ++currentLevel) currentLevel = 0;
  loadLevel(currentLevel);
};

export const gameObjects: GameObject[] = [];

export const camera = { position: { x: 0, y: 0 } };

export function reset() {
  new Audio("/sounds/fail.mp3").play();
  loadLevel(currentLevel);
}

const pigeon = new Pigeon(goal);

function loadLevel(index: number) {
  const lvl = levels[index];

  gameObjects.splice(0, gameObjects.length, ...lvl.gameObjects);
  gameObjects.forEach(gObj => (gObj.disabled = false));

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
  const delta = (now - lastTime) / 1000; // seconds
  lastTime = now;

  // Clear
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = isWin ? "lightgreen" : "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Camera
  camera.position.x = -player.position.x + w / 2 - player.width / 2;
  camera.position.y = -player.position.y + h / 2 - player.height / 2 + 100;
  ctx.setTransform(1, 0, 0, 1, camera.position.x, camera.position.y);

  // --- Frame-rate–independent movement ---
  const moveSpeed = 500; // px/sec
  const jumpForce = Math.sqrt(2 * 2000 * 170); // px/sec

  // Horizontal
  player.velocity.x = (Number(keys.right) - Number(keys.left)) * moveSpeed;
  if (keys.up && player.onGround) {
    new Audio("/sounds/jump.mp3").play();
    player.velocity.y = -jumpForce;
  }

  gameObjects.forEach(o => o.draw(ctx));
  pigeon.update(delta);
  pigeon.draw();
  goal.draw(ctx);

  // Update and draw
  player.update(gameObjects, delta);
  player.updateAnimation(delta);
  player.draw(ctx);
}

animate();
listenEvents();