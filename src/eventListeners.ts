import { player, keys } from "./main";

export function listenEvents() {
  window.addEventListener("keydown", ({ key }) => {
    if (key === "a") keys.left = true;
    else if (key === "d") keys.right = true;
    else if (key === "w" && player.onGround) player.velocity.y = -20;
  });

  window.addEventListener("keyup", ({ key }) => {
    if (key === "a") keys.left = false;
    else if (key === "d") keys.right = false;
  });
}
