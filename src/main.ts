import { listenEvents } from "./eventListeners";
import { Platform } from "./Platform";
import { Player } from "./Player";

export const canvas = document.getElementById("canvas") as HTMLCanvasElement;
if (!canvas) throw new Error("Canvas not found!");

const { innerWidth: w, innerHeight: h } = window;
canvas.width = w;
canvas.height = h;

export const ctx = canvas.getContext("2d")!;
export const player = new Player();
export const keys = { left: false, right: false };

const platforms = [
  new Platform(0, innerHeight - 100, 500, 100),
]

function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, w, h);

  player.velocity.x = (Number(keys.right) - Number(keys.left)) * 10;
  player.update(platforms);
  player.draw(ctx);

  platforms.forEach(p => p.draw(ctx));
}

animate();

listenEvents();