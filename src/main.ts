import { listenEvents } from "./eventListeners";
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

const goal = {
  x: 1080,
  y: 80
}

const goalImage = new Image();
goalImage.src = '/goal.png';

export const player = new Player(goal);
export const keys = { left: false, right: false, up: false };

let isWin = false;
export const win = () => {
  isWin = true;
  if (levels.length == ++currentLevel) currentLevel = 0;
  loadLevel(currentLevel)
};

const objects = {
  platforms: [
    new Platform(0, 0, 0, 0)
  ],
  spikes: [
    new Spike(0, 0)
  ]
}

export const camera = {
  position: {
    x: 0,
    y: 0
  }
}

export function reset() {
  player.position = { x: 0, y: 0 };
  player.velocity = { x: 0, y: 0 };
  const start = levels[currentLevel].pigeonStart;
  pigeon.position = {
    x: start?.x ?? 0,
    y: start?.y ?? 0
  };
}

const pigeon = new Pigeon(goal);

let currentLevel = 0;

function loadLevel(index: number) {
  const lvl = levels[index];

  objects.platforms = lvl.platforms.map(p => new Platform(p.x, p.y, p.width, p.height));
  objects.spikes = lvl.spikes.map(s => new Spike(s.x, s.y));
  player.position = { x: 0, y: 0 };
  player.velocity = { x: 0, y: 0 };
  pigeon.position = lvl.pigeonStart ? { ...lvl.pigeonStart } : { x: 0, y: -200 };

  goal.x = lvl.goal.x;
  goal.y = lvl.goal.y;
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
  player.update(objects);
  player.updateAnimation(delta);
  player.draw(ctx);

  // Draw platforms
  objects.platforms.forEach(p => { p.draw(ctx) });
  objects.spikes.forEach(s => { s.draw(ctx) });

  pigeon.update(delta);
  pigeon.draw();

  ctx.fillStyle = '#0f08';
  ctx.drawImage(goalImage, goal.x, goal.y, 100, 100);
}

animate();

listenEvents();