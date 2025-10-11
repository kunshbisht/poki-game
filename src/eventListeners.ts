import { keys } from "./main";

export function listenEvents() {
  const keyMap: Record<string, keyof typeof keys> = {
    a: "left",
    ArrowLeft: "left",
    d: "right",
    ArrowRight: "right",
    w: "up",
    ArrowUp: "up",
    " ": "up",
    Spacebar: "up",
  };

  (["keydown", "keyup"] as ("keydown" | "keyup")[]).forEach(eventType => {
    window.addEventListener(eventType, ({ key }) => {
      const action = keyMap[key];
      if (action) keys[action] = eventType === "keydown";
    });
  });


  const controls: (keyof typeof keys)[] = ["left", "right", "up"];

  controls.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    el.addEventListener("touchstart", () => keys[id] = true);
    el.addEventListener("touchend", () => keys[id] = false);
  });

  let resizeTimeout: number | undefined;

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout); // prevent multiple reloads while resizing
    resizeTimeout = setTimeout(() => {
      location.reload();
    }, 300); // waits 300ms after resizing stops
  });
}
