import { listenEvents } from "./eventListeners";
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

const goal = {
  x: 1080,
  y: 80
}

export const player = new Player(goal);
export const keys = { left: false, right: false };

let isWin = false;
export const win = () => { isWin = true; };

const objects = {
  platforms: [
    new Platform(-200, -300, 100, 600),
    new Platform(-100, 200, 1300, 100),
    new Platform(1200, -300, 100, 600),
  ],
  spikes: [
    new Spike(450, 200),
    new Spike(500, 200),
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
  pigeon.position = { x: 0, y: -200 };
}

const pigeon = new Pigeon(goal);

function animate() {
  requestAnimationFrame(animate);

  // Clear the canvas
  ctx.setTransform(1, 0, 0, 1, 0, 0); // reset any previous translation
  ctx.fillStyle = isWin ? 'green' : 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update camera to follow player
  camera.position.x = -player.position.x + w / 2 - player.width / 2;
  camera.position.y = -player.position.y + h / 2 - player.height / 2 + 100;

  // Apply camera transform
  ctx.setTransform(1, 0, 0, 1, camera.position.x, camera.position.y);

  // Update player
  player.velocity.x = (Number(keys.right) - Number(keys.left)) * 10;
  player.update(objects);
  player.draw(ctx);

  // Draw platforms
  objects.platforms.forEach(p => { p.draw(ctx) });
  objects.spikes.forEach(s => { s.draw(ctx) });

  pigeon.draw();

  ctx.fillStyle = '#0f08';
  ctx.fillRect(goal.x, goal.y, 120, 120)
}

animate();

listenEvents();