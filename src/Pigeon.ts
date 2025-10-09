import { ctx, reset } from "./main";

export class Pigeon {
  position: { x: number; y: number; };
  speed = 5;
  goal: {
    x: number;
    y: number;
  };

  constructor(goal: { x: number; y: number; }, x = 0, y = -200) {
    this.position = { x, y };
    this.goal = goal;
  }

  draw() {
    if (this.position.x <= this.goal.x || !this.position.x) {
      this.position.x += this.speed;
    } else {
      reset();
    }

    ctx.fillStyle = "blue";
    ctx.beginPath(); // start drawing
    ctx.arc(this.position.x, this.position.y, 50, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill(); // actually draw the circle
  }
}