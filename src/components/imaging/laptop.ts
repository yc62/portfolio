import {
  BoxGeometry, CatmullRomCurve3, CircleGeometry, Color, CylinderGeometry, ExtrudeGeometry, Group, InstancedMesh, Material, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, Object3D, Path, PlaneGeometry, Shape, TubeGeometry, Vector3,
  type BufferGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createScreen, dice, grain, legends, tag, traces, type KeyCap, type ScreenCopy } from "./textures";
import type { Pose } from "./timeline";

const W = 3.2;
const D = 2.2;
const CORNER = 0.15;
const TRAY = 0.085;
const DECK = 0.035;
const HINGE = TRAY + DECK + 0.014;

function outline<T extends Path>(path: T, w: number, d: number, r: number, x = 0, y = 0) {
  const [l, b, t, u] = [x - w / 2, y - d / 2, x + w / 2, y + d / 2];
  path.moveTo(l + r, b);
  path.lineTo(t - r, b).absarc(t - r, b + r, r, -Math.PI / 2, 0, false);
  path.lineTo(t, u - r).absarc(t - r, u - r, r, 0, Math.PI / 2, false);
  path.lineTo(l + r, u).absarc(l + r, u - r, r, Math.PI / 2, Math.PI, false);
  path.lineTo(l, b + r).absarc(l + r, b + r, r, Math.PI, Math.PI * 1.5, false);
  return path;
}

type Hole = { w: number; d: number; r: number; x?: number; z?: number };

/** A flat plate lying on y = 0, with softened edges so it catches the light. */
function plate(w: number, d: number, h: number, r: number, { bevel = 0.008, hole }: { bevel?: number; hole?: Hole } = {}) {
  const shape = outline(new Shape(), w - bevel * 2, d - bevel * 2, Math.max(r - bevel, 0.001));
  if (hole) shape.holes.push(outline(new Path(), hole.w + bevel * 2, hole.d + bevel * 2, hole.r + bevel, hole.x, -(hole.z ?? 0)));
  const geometry = new ExtrudeGeometry(shape, {
    depth: h - bevel * 2, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 14,
  });
  return geometry.rotateX(-Math.PI / 2).translate(0, bevel, 0);
}

function makeMaterials() {
  const noise = grain();
  return {
    metal: new MeshPhysicalMaterial({ color: "#d3d7db", metalness: 1, roughness: 0.34, bumpMap: noise, bumpScale: 0.12 }),
    pad: new MeshPhysicalMaterial({ color: "#c9cdd2", metalness: 0.95, roughness: 0.3 }),
    dark: new MeshStandardMaterial({ color: "#15181b", metalness: 0.3, roughness: 0.6 }),
    key: new MeshStandardMaterial({ color: "#1a1d20", roughness: 0.5, bumpMap: noise, bumpScale: 0.1 }),
    glass: new MeshPhysicalMaterial({ color: "#050607", roughness: 0.3, specularIntensity: 0.35 }),
    frame: new MeshStandardMaterial({ color: "#5b636b", metalness: 0.85, roughness: 0.5, bumpMap: noise, bumpScale: 0.15 }),
    board: new MeshStandardMaterial({ map: traces(), metalness: 0.25, roughness: 0.48 }),
    chip: new MeshStandardMaterial({ color: "#0f1214", roughness: 0.42 }),
    steel: new MeshStandardMaterial({ color: "#d5d9dd", metalness: 1, roughness: 0.24 }),
    pins: new MeshStandardMaterial({ color: "#c8b486", metalness: 1, roughness: 0.35 }),
    battery: new MeshPhysicalMaterial({ color: "#262b31", roughness: 0.52, clearcoat: 0.25, clearcoatRoughness: 0.5 }),
    paper: new MeshStandardMaterial({ color: "#eef1f4", roughness: 0.8 }),
    signal: new MeshPhysicalMaterial({ color: "#d2430b", metalness: 0, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3 }),
    data: new MeshStandardMaterial({ color: "#ffffff", roughness: 0.45 }),
  };
}

type Materials = ReturnType<typeof makeMaterials>;

function mesh(geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) {
  const made = new Mesh(geometry, material);
  made.position.set(x, y, z);
  made.castShadow = made.receiveShadow = true;
  return made;
}

/** Many copies of one shape, each placed by hand. */
function copies(geometry: BufferGeometry, material: Material, count: number, place: (item: Object3D, index: number) => void) {
  const made = new InstancedMesh(geometry, material, count);
  const item = new Object3D();
  for (let i = 0; i < count; i++) {
    item.position.set(0, 0, 0);
    item.rotation.set(0, 0, 0);
    item.scale.set(1, 1, 1);
    place(item, i);
    item.updateMatrix();
    made.setMatrixAt(i, item.matrix);
  }
  made.castShadow = made.receiveShadow = true;
  return made;
}

const KEYS = { width: 2.66, depth: 1.04, z: -0.36 };

/** Each row as [label, width in key units]. Every row adds up to 14.5. */
const ROWS: readonly (readonly [string, number])[][] = [
  [["esc", 1.5], ...Array.from({ length: 12 }, (_, i) => [`F${i + 1}`, 1] as const), ["del", 1]],
  [..."`1234567890-=".split("").map((label) => [label, 1] as const), ["back", 1.5]],
  [["tab", 1.5], ..."QWERTYUIOP[]\\".split("").map((label) => [label, 1] as const)],
  [["caps", 1.75], ..."ASDFGHJKL;'".split("").map((label) => [label, 1] as const), ["enter", 1.75]],
  [["shift", 2.25], ..."ZXCVBNM,./".split("").map((label) => [label, 1] as const), ["shift", 2.25]],
  [["ctrl", 1.25], ["fn", 1], ["alt", 1.25], ["", 5.75], ["alt", 1.25], ["ctrl", 1], ["◀", 1], ["▼", 1], ["▶", 1]],
];

function layKeys(): KeyCap[] {
  const unit = KEYS.width / 14.5;
  const pitch = KEYS.depth / 5.62;
  const gap = 0.026;
  let top = -KEYS.depth / 2;
  return ROWS.flatMap((row, index) => {
    const depth = index === 0 ? pitch * 0.62 : pitch;
    let left = -KEYS.width / 2;
    const keys = row.map(([label, units]) => {
      const width = units * unit;
      const key = { x: left + width / 2, z: top + depth / 2, width: width - gap, depth: depth - gap, label };
      left += width;
      return key;
    });
    top += depth;
    return keys;
  });
}

function makeDeck(m: Materials, font: string) {
  const deck = new Group();
  const well = { w: KEYS.width + 0.03, d: KEYS.depth + 0.03, r: 0.035, z: KEYS.z };
  deck.add(mesh(plate(W, D, DECK, CORNER, { hole: well }), m.metal));
  deck.add(mesh(plate(KEYS.width + 0.1, KEYS.depth + 0.1, 0.012, 0.03, { bevel: 0.002 }), m.dark, 0, 0.002, KEYS.z));

  const keys = layKeys();
  const caps = keys.map(({ x, z, width, depth }) => new RoundedBoxGeometry(width, 0.03, depth, 3, 0.011).translate(x, 0, z));
  deck.add(mesh(mergeGeometries(caps), m.key, 0, 0.027, KEYS.z));
  caps.forEach((cap) => cap.dispose());
  const letters = new Mesh(
    new PlaneGeometry(KEYS.width, KEYS.depth).rotateX(-Math.PI / 2),
    new MeshStandardMaterial({ map: legends(keys, KEYS.width, KEYS.depth, font), transparent: true, roughness: 0.6, depthWrite: false }),
  );
  letters.position.set(0, 0.0428, KEYS.z);
  deck.add(letters);

  deck.add(mesh(plate(1.2, 0.72, 0.004, 0.05, { bevel: 0.001 }), m.dark, 0, DECK - 0.0025, 0.62));
  deck.add(mesh(plate(1.188, 0.708, 0.005, 0.045, { bevel: 0.0015 }), m.pad, 0, DECK - 0.0025, 0.62));

  // Speaker holes either side of the keys.
  const holes = copies(new CircleGeometry(0.0085, 10).rotateX(-Math.PI / 2), m.dark, 2 * 5 * 36, (item, i) => {
    const side = i % 2 ? 1 : -1;
    const at = Math.floor(i / 2);
    item.position.set(side * (1.405 + (at % 5) * 0.03), DECK + 0.0006, KEYS.z - 0.5 + Math.floor(at / 5) * 0.0286);
  });
  holes.castShadow = false;
  deck.add(holes);

  const hinge = mesh(new CylinderGeometry(0.03, 0.03, 2.5, 20).rotateZ(Math.PI / 2), m.dark, 0, DECK - 0.012, -D / 2 + 0.012);
  deck.add(hinge);
  return deck;
}

function makeLid(m: Materials, screen: MeshBasicMaterial) {
  // Shut, the lid runs from its hinge (the origin) toward the reader, with the screen face down.
  const lid = new Group();
  const middle = D / 2;
  lid.add(mesh(plate(W, D, 0.045, CORNER, { bevel: 0.012 }), m.metal, 0, 0.012, middle));
  lid.add(mesh(plate(W - 0.03, D - 0.03, 0.014, CORNER - 0.015, { bevel: 0.003 }), m.glass, 0, 0, middle));
  const picture = new Mesh(new PlaneGeometry(W - 0.17, (W - 0.17) * 0.625).rotateX(Math.PI / 2), screen);
  picture.position.set(0, -0.0012, middle + 0.02);
  lid.add(picture);
  const label = mesh(new BoxGeometry(0.52, 0.003, 0.2275), new MeshStandardMaterial({ map: tag(), roughness: 0.55 }), 1.12, 0.058, D - 0.3);
  lid.add(label);
  // Clear glass over the picture, so the studio lights slide across it.
  const pane = new Mesh(
    new PlaneGeometry(W - 0.17, (W - 0.17) * 0.625).rotateX(Math.PI / 2),
    new MeshPhysicalMaterial({ color: "#000000", roughness: 0.1, transparent: true, opacity: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false }),
  );
  pane.position.set(0, -0.0024, middle + 0.02);
  lid.add(pane);
  return lid;
}

function makeTray(m: Materials) {
  const tray = new Group();
  tray.add(mesh(plate(W, D, 0.022, CORNER), m.metal));
  tray.add(mesh(plate(W, D, TRAY, CORNER, { bevel: 0.01, hole: { w: W - 0.12, d: D - 0.12, r: CORNER - 0.05 } }), m.metal));
  // Screw posts, ribs and vents, seen once the laptop is apart.
  tray.add(copies(new CylinderGeometry(0.035, 0.04, 0.045, 20), m.metal, 8, (item, i) => {
    item.position.set(((i % 4) - 1.5) * 0.93, 0.04, i < 4 ? -0.92 : 0.92);
  }));
  tray.add(copies(new BoxGeometry(0.012, 0.02, 1.5), m.metal, 5, (item, i) => item.position.set((i - 2) * 0.6, 0.028, 0)));
  tray.add(copies(new RoundedBoxGeometry(0.03, 0.004, 0.34, 2, 0.002), m.dark, 26, (item, i) => {
    item.position.set((i - 12.5) * 0.075, 0.0225, -0.6);
  }));
  // Ports along both sides.
  const ports = [[-1, -0.72, 0.13], [-1, -0.48, 0.13], [-1, -0.22, 0.06], [1, -0.72, 0.13], [1, -0.4, 0.2]];
  tray.add(copies(new RoundedBoxGeometry(0.012, 0.034, 1, 3, 0.005), m.dark, ports.length, (item, i) => {
    const [side, z, length] = ports[i];
    item.position.set(side * (W / 2 - 0.004), 0.046, z);
    item.scale.z = length;
  }));
  return tray;
}

function makeFan(m: Materials) {
  const fan = new Group();
  fan.add(mesh(new CylinderGeometry(0.36, 0.36, 0.012, 56), m.chip));
  const rim = outline(new Shape(), 0.76, 0.76, 0.375);
  rim.holes.push(outline(new Path(), 0.66, 0.66, 0.3299));
  fan.add(mesh(new ExtrudeGeometry(rim, { depth: 0.05, bevelSize: 0.004, bevelThickness: 0.004, curveSegments: 40 }).rotateX(-Math.PI / 2), m.frame));
  const rotor = new Group();
  rotor.add(mesh(new CylinderGeometry(0.115, 0.12, 0.05, 36), m.dark, 0, 0.034));
  rotor.add(mesh(new CylinderGeometry(0.055, 0.055, 0.004, 28), m.steel, 0, 0.061));
  rotor.add(copies(new BoxGeometry(0.21, 0.032, 0.006), m.dark, 31, (item, i) => {
    const angle = (i / 31) * Math.PI * 2;
    item.position.set(Math.cos(angle) * 0.21, 0.032, Math.sin(angle) * 0.21);
    item.rotation.y = -angle + 0.5;
  }));
  fan.add(rotor);
  return { fan, rotor };
}

const BAY = { x: 1.0, z: 0.42 };

function makeBoard(m: Materials) {
  const board = new Group();
  board.add(mesh(plate(W - 0.16, D - 0.16, 0.014, CORNER - 0.07, { bevel: 0.004 }), m.frame));

  // The box's own texture layout keeps the copper runs even across the top.
  board.add(mesh(new BoxGeometry(2.94, 0.014, 0.94), m.board, 0, 0.022, -0.52));

  const { fan, rotor } = makeFan(m);
  fan.position.set(-1.02, 0.024, -0.52);
  board.add(fan);

  // Processor, its cooler, and the pipe that carries heat to the fan.
  board.add(mesh(plate(0.44, 0.44, 0.02, 0.02, { bevel: 0.003 }), m.chip, -0.12, 0.029, -0.48));
  board.add(mesh(plate(0.33, 0.33, 0.022, 0.03, { bevel: 0.006 }), m.steel, -0.12, 0.046, -0.48));
  for (const shift of [0, 0.075]) {
    const curve = new CatmullRomCurve3([
      new Vector3(0, 0, -0.44 - shift), new Vector3(-0.3, 0, -0.46 - shift), new Vector3(-0.52, 0, -0.68 - shift),
      new Vector3(-0.72, 0, -0.86 - shift * 0.6), new Vector3(-1.34, 0, -0.88 - shift * 0.6),
    ]);
    const pipe = mesh(new TubeGeometry(curve, 64, 0.029, 14), m.steel, 0, 0.075, 0);
    pipe.scale.y = 0.55;
    board.add(pipe);
  }
  board.add(copies(new BoxGeometry(0.006, 0.05, 0.09), m.steel, 52, (item, i) => item.position.set(-1.36 + i * 0.0135, 0.05, -0.965)));

  // Two memory modules.
  for (const z of [-0.8, -0.47]) {
    board.add(mesh(plate(1.02, 0.24, 0.012, 0.008, { bevel: 0.002 }), m.board, 0.88, 0.04, z));
    board.add(mesh(new BoxGeometry(1.04, 0.03, 0.035), m.dark, 0.88, 0.044, z + 0.135));
    board.add(copies(new RoundedBoxGeometry(0.17, 0.016, 0.13, 2, 0.004), m.chip, 5, (item, i) => item.position.set(0.48 + i * 0.2, 0.058, z - 0.02)));
    board.add(copies(new BoxGeometry(0.008, 0.003, 0.03), m.pins, 60, (item, i) => item.position.set(0.39 + i * 0.0166, 0.0535, z + 0.103)));
  }

  // Small parts scattered where a real board has them: around the processor and between the modules.
  const roll = dice(11);
  const spots = Array.from({ length: 90 }, () => {
    const near = roll() < 0.6;
    return near
      ? { x: -0.12 + (roll() - 0.5) * 0.86, z: roll() < 0.5 ? -0.82 + roll() * 0.08 : -0.2 + roll() * 0.12 }
      : { x: 0.4 + roll() * 0.98, z: -0.26 + roll() * 0.16 };
  });
  board.add(copies(new BoxGeometry(0.03, 0.018, 0.016), m.steel, 45, (item, i) => {
    item.position.set(spots[i].x, 0.036, spots[i].z);
    item.rotation.y = i % 3 ? 0 : Math.PI / 2;
  }));
  board.add(copies(new RoundedBoxGeometry(0.05, 0.026, 0.05, 2, 0.004), m.chip, 45, (item, i) => {
    item.position.set(spots[i + 45].x, 0.04, spots[i + 45].z);
    item.scale.setScalar(i % 4 ? 0.7 : 1.3);
  }));

  // Battery cells.
  for (let cell = 0; cell < 3; cell++) {
    board.add(mesh(plate(0.6, 0.88, 0.052, 0.035, { bevel: 0.012 }), m.battery, -1.15 + cell * 0.62, 0.014, 0.52));
  }
  board.add(mesh(plate(0.36, 0.2, 0.002, 0.01, { bevel: 0.0005 }), m.paper, -0.53, 0.066, 0.7));
  board.add(copies(new BoxGeometry(1, 0.001, 0.009), m.dark, 4, (item, i) => {
    item.position.set(-0.55 - (i % 2) * 0.03, 0.0686, 0.64 + i * 0.038);
    item.scale.x = i % 2 ? 0.2 : 0.26;
  }));
  board.add(mesh(new BoxGeometry(0.2, 0.004, 0.17), m.dark, -0.53, 0.05, 0.02));

  // The bay the disk slides out of: two rails and a connector.
  board.add(mesh(plate(1.0, 0.52, 0.004, 0.02, { bevel: 0.001 }), m.dark, BAY.x, 0.014, BAY.z));
  for (const side of [-1, 1]) board.add(mesh(new RoundedBoxGeometry(1.0, 0.05, 0.03, 2, 0.006), m.steel, BAY.x, 0.036, BAY.z + side * 0.255));
  board.add(mesh(new RoundedBoxGeometry(0.06, 0.045, 0.36, 2, 0.006), m.chip, BAY.x - 0.47, 0.036, BAY.z));

  board.add(copies(new CylinderGeometry(0.026, 0.026, 0.012, 20), m.steel, 9, (item, i) => {
    const spot = [[-1.42, -0.1], [-0.45, -0.1], [-0.4, -0.93], [0.3, -0.93], [0.3, -0.14], [1.42, -0.12], [1.42, 0.9], [0.56, 0.9], [1.0, 0.82]][i];
    item.position.set(spot[0], 0.034, spot[1]);
  }));
  return { board, rotor };
}

const GRID = { columns: 26, rows: 11 };
const USED = ["#4a545f", "#8a95a0", "#2a3138", "#b3bcc5"].map((value) => new Color(value));
const CLEAN = new Color("#ffffff");

/** The disk, and the data standing on it as small blocks. */
function makeDisk(m: Materials) {
  const disk = new Group();
  disk.add(mesh(plate(0.9, 0.44, 0.05, 0.028, { bevel: 0.007 }), m.signal));
  disk.add(mesh(new BoxGeometry(0.05, 0.012, 0.34), m.pins, -0.465, 0.024));

  const roll = dice(5);
  const size = 0.024;
  const pitch = 0.0305;
  const count = GRID.columns * GRID.rows;
  const old = Array.from({ length: count }, () => ({ tall: roll() < 0.14 ? 0 : 0.03 + roll() ** 2 * 0.17, color: USED[Math.floor(roll() * USED.length)] }));
  const blocks = new InstancedMesh(new BoxGeometry(size, 1, size).translate(0, 0.5, 0), m.data, count);
  blocks.castShadow = blocks.receiveShadow = true;
  blocks.frustumCulled = false;
  disk.add(blocks);

  const item = new Object3D();
  return {
    disk,
    setData({ blocks: raised, wiped, written }: Pose) {
      blocks.visible = raised > 0.001;
      if (!blocks.visible) return;
      for (let i = 0; i < count; i++) {
        const column = Math.floor(i / GRID.rows);
        const row = i % GRID.rows;
        // Each column waits its turn, so the change sweeps along the disk.
        const turn = (done: number) => Math.min(1, Math.max(0, done * 1.25 - (column / GRID.columns) * 1) * 4);
        const clean = turn(written);
        const tall = clean > 0 ? clean * 0.06 : old[i].tall * (1 - turn(wiped));
        item.position.set((column - (GRID.columns - 1) / 2) * pitch, 0.0495, (row - (GRID.rows - 1) / 2) * pitch);
        item.scale.set(1, Math.max(tall * raised, 0.0001), 1);
        item.updateMatrix();
        blocks.setMatrixAt(i, item.matrix);
        blocks.setColorAt(i, clean > 0 ? CLEAN : old[i].color);
      }
      blocks.instanceMatrix.needsUpdate = true;
      if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;
    },
  };
}

export function createLaptop(copy: ScreenCopy, font: string) {
  const m = makeMaterials();
  const screen = createScreen(copy, font);
  const laptop = new Group();
  const tray = makeTray(m);
  const { board, rotor } = makeBoard(m);
  const deck = makeDeck(m, font);
  const lid = makeLid(m, new MeshBasicMaterial({ map: screen.texture, toneMapped: false }));
  const { disk, setData } = makeDisk(m);
  board.add(disk);
  laptop.add(tray, board, deck, lid);

  return {
    laptop,
    pose(pose: Pose) {
      laptop.rotation.y = pose.turn;
      // Shut away inside, the parts must not poke through the case.
      board.scale.y = 0.55 + 0.45 * Math.min(1, pose.boardLift * 4);
      board.position.y = 0.023 + pose.boardLift;
      deck.position.y = TRAY + pose.deckLift;
      lid.position.set(0, HINGE + pose.displayLift, -D / 2 + 0.01 + pose.lidForward * D);
      lid.rotation.x = -pose.lid;
      rotor.rotation.y = pose.fan;
      disk.position.set(BAY.x + pose.diskOut * 1.35, 0.022 + pose.diskOut * 0.12, BAY.z);
      setData(pose);
      screen.show(pose.screen);
    },
  };
}
