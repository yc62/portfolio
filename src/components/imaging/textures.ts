import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
import type { ScreenState } from "./timeline";

export type ScreenCopy = { network: string; install: string; update: string; ready: string };

/** The same "random" numbers every time, so the laptop never changes between visits. */
export function dice(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function paint(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  // Every canvas here is copied to the graphics card, which is far quicker from ordinary memory.
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("No 2D canvas");
  draw(context);
  const texture = new CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

/** Fine grain, for bead-blasted metal. */
export function grain() {
  const roll = dice(7);
  const texture = paint(256, 256, (context) => {
    const image = context.createImageData(256, 256);
    for (let i = 0; i < image.data.length; i += 4) {
      image.data.fill(120 + roll() * 60, i, i + 3);
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

export type KeyCap = { x: number; z: number; width: number; depth: number; label: string };

/** Every key's letter on one see-through sheet. The sheet covers `width` by `depth`, centred on the keys. */
export function legends(keys: readonly KeyCap[], width: number, depth: number, font: string) {
  const scale = 2048 / width;
  const texture = paint(2048, Math.round(depth * scale), (context) => {
    context.fillStyle = "#e4e8ec";
    context.textAlign = "center";
    context.textBaseline = "middle";
    for (const key of keys) {
      const small = key.label.length > 1;
      context.font = `${small ? 400 : 500} ${small ? 30 : 56}px ${font}`;
      context.fillText(key.label, (key.x + width / 2) * scale, (key.z + depth / 2) * scale);
    }
  });
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** Copper runs under a dark board. */
export function traces() {
  const roll = dice(23);
  const texture = paint(1536, 512, (context) => {
    context.fillStyle = "#1a2528";
    context.fillRect(0, 0, 1536, 512);
    context.lineWidth = 2;
    for (let bus = 0; bus < 46; bus++) {
      const x = roll() * 1536;
      const y = roll() * 512;
      const run = 60 + roll() * 260;
      const turn = (roll() - 0.5) * 120;
      context.strokeStyle = bus % 3 ? "#2b3c40" : "#35494d";
      for (let line = 0; line < 3 + roll() * 6; line++) {
        const shift = line * 6;
        context.beginPath();
        context.moveTo(x, y + shift);
        context.lineTo(x + run, y + shift);
        context.lineTo(x + run + Math.abs(turn), y + shift + turn);
        context.lineTo(x + run * 1.8 + Math.abs(turn), y + shift + turn);
        context.stroke();
      }
    }
    for (let via = 0; via < 420; via++) {
      context.fillStyle = via % 4 ? "#3d5054" : "#8d979b";
      context.beginPath();
      context.arc(roll() * 1536, roll() * 512, 1.6 + roll() * 1.6, 0, 7);
      context.fill();
    }
  });
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** A soft dark patch where the laptop meets the table. */
export function contactShadow() {
  return paint(512, 512, (context) => {
    context.shadowColor = "rgba(20,24,29,0.75)";
    context.shadowBlur = 70;
    // Only the blur lands on the canvas; the shape that casts it is far off to the side.
    context.shadowOffsetX = 2000;
    context.fillRect(-1890, 150, 292, 212);
  });
}

/** A property tag: a barcode and nothing else, since it stands for any laptop. */
export function tag() {
  const roll = dice(31);
  const texture = paint(512, 224, (context) => {
    context.fillStyle = "#f7f8f9";
    context.fillRect(0, 0, 512, 224);
    context.fillStyle = "#14181d";
    for (let x = 44; x < 462; ) {
      const bar = 3 + Math.floor(roll() * 4) * 3;
      context.fillRect(x, 36, Math.min(bar, 468 - x), 152);
      x += bar + 4 + Math.floor(roll() * 3) * 3;
    }
  });
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

const SCREEN = { width: 1440, height: 900 };

function progressScreen(context: CanvasRenderingContext2D, title: string, done: number, font: string) {
  const { width, height } = SCREEN;
  context.fillStyle = "#0c1116";
  context.fillRect(0, 0, width, height);
  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.fillStyle = "#f4f6f8";
  context.font = `500 64px ${font}`;
  context.fillText(title, 170, 420);
  context.fillStyle = "#2a323b";
  context.fillRect(170, 492, 1100, 10);
  context.fillStyle = "#f4f6f8";
  context.fillRect(170, 492, 1100 * done, 10);
  context.fillStyle = "#a7b1bb";
  context.font = `400 44px ${font}`;
  context.fillText(`${Math.round(done * 100)}%`, 170, 582);
}

function readyScreen(context: CanvasRenderingContext2D, title: string, font: string) {
  const { width, height } = SCREEN;
  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#c9d6e2");
  sky.addColorStop(1, "#eef2f5");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);
  const ridges = [
    { color: "#a9bccd", y: 520, tall: 90, wide: 260 },
    { color: "#7e98ae", y: 610, tall: 74, wide: 330 },
    { color: "#526d85", y: 700, tall: 60, wide: 210 },
    { color: "#2c4257", y: 790, tall: 44, wide: 290 },
  ];
  ridges.forEach(({ color, y, tall, wide }, index) => {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(0, height);
    for (let x = 0; x <= width; x += 12) {
      context.lineTo(x, y - Math.sin(x / wide + index * 1.9) * tall - Math.sin(x / (wide * 0.37) + index) * tall * 0.3);
    }
    context.lineTo(width, height);
    context.fill();
  });
  context.textAlign = "center";
  context.fillStyle = "#14181d";
  context.font = `500 66px ${font}`;
  context.fillText(title, width / 2, 270);
  context.fillStyle = "rgba(255,255,255,0.78)";
  context.beginPath();
  context.roundRect(width / 2 - 250, 796, 500, 80, 20);
  context.fill();
  ["#14181d", "#4a545f", "#7e98ae", "#526d85", "#98a3ad", "#2c4257"].forEach((color, index) => {
    context.fillStyle = color;
    context.beginPath();
    context.roundRect(width / 2 - 230 + index * 80, 808, 56, 56, 13);
    context.fill();
  });
}

/** The laptop's own screen. It repaints only when what it shows has changed. */
export function createScreen(copy: ScreenCopy, font: string) {
  const texture = paint(SCREEN.width, SCREEN.height, () => {});
  texture.colorSpace = SRGBColorSpace;
  const context = (texture.image as HTMLCanvasElement).getContext("2d")!;
  let shown = "";
  return {
    texture,
    show({ view, done }: ScreenState) {
      const key = `${view}${Math.round(done * 100)}`;
      if (key === shown) return;
      shown = key;
      if (view === "off") {
        context.fillStyle = "#050607";
        context.fillRect(0, 0, SCREEN.width, SCREEN.height);
      } else if (view === "ready") readyScreen(context, copy.ready, font);
      else progressScreen(context, copy[view], done, font);
      texture.needsUpdate = true;
    },
  };
}
