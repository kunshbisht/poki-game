import type { Player } from "./Player";
import { Platform } from "./Platform";

export class MovingPlatform extends Platform {
  private start: { x: number; y: number };
  private end: { x: number; y: number };
  private direction: number = 1; // 1 = towards end, -1 = towards start
  private speed: number;

  constructor(x1: number, y1: number, x2: number, y2: number, width: number, height: number, speed: number = 300) {
    super(x1, y1, width, height);
    this.start = { x: x1, y: y1 };
    this.end = { x: x2, y: y2 };
    this.speed = speed;
  }

  update(player: Player, objects: any[], delta: number): void {
    // Move platform along line from start to end
    const dx = this.end.x - this.start.x;
    const dy = this.end.y - this.start.y;

    // Current position relative to start
    let t = ((this.position.x - this.start.x) * dx + (this.position.y - this.start.y) * dy) / (dx * dx + dy * dy);

    // Move along direction
    const moveAmount = this.speed * delta / Math.sqrt(dx * dx + dy * dy);
    t += moveAmount * this.direction;

    // Reverse if out of bounds and clamp
    if (t >= 1) { t = 1; this.direction = -1; }
    if (t <= 0) { t = 0; this.direction = 1; }

    // Update position
    this.position.x = this.start.x + dx * t;
    this.position.y = this.start.y + dy * t;

    // Call Platform's collision logic
    super.update(player, objects, delta);
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = "cornflowerblue";
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}
