import { listenEvents } from "./eventListeners";
import { Platform } from "./Platform";
import { Player } from "./Player";
import { Spike } from "./Spike";

export const canvas = document.getElementById("canvas") as HTMLCanvasElement;
if (!canvas) throw new Error("Canvas not found!");

const { innerWidth: w, innerHeight: h } = window;
canvas.width = w;
canvas.height = h;

export const ctx = canvas.getContext("2d")!;

const goal = {
  x: 1080,
  y: 380
}

export const player = new Player(goal);
export const keys = { left: false, right: false };

let isWin = false;
export const win = () => { isWin = true; };

const objects = {
  platforms: [
    new Platform(-100, 200, 100, 400),
    new Platform(0, 500, 1200, 100),
    new Platform(1200, 200, 100, 400),
  ],
  spikes: [
    new Spike(450, 500),
    new Spike(500, 500),
  ]
}

export const camera = {
  position: {
    x: 0,
    y: 0
  }
}

function animate() {
  requestAnimationFrame(animate);

  // Clear the canvas
  ctx.setTransform(1, 0, 0, 1, 0, 0); // reset any previous translation
  ctx.fillStyle = isWin ? 'green' : 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update camera to follow player
  camera.position.x = -player.position.x + w / 2 - player.width / 2;
  camera.position.y = -player.position.y + h / 2 - player.height / 2;

  // Apply camera transform
  ctx.setTransform(1, 0, 0, 1, camera.position.x, camera.position.y);

  // Update player
  player.velocity.x = (Number(keys.right) - Number(keys.left)) * 10;
  player.update(objects);
  player.draw(ctx);

  // Draw platforms
  objects.platforms.forEach(p => { p.draw(ctx) });
  objects.spikes.forEach(s => { s.draw(ctx) });

  ctx.fillStyle = '#0f08';
  ctx.fillRect(goal.x, goal.y, 120, 120)
}

animate();

listenEvents();