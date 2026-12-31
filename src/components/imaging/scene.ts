import {
  Color, DirectionalLight, Mesh, MeshBasicMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene,
  ShadowMaterial, Texture, WebGLRenderer, type Material,
} from "three";
import { createLaptop } from "./laptop";
import { contactShadow, type ScreenCopy } from "./textures";
import { poseAt } from "./timeline";

const FOV = 28;

/** A photo studio: a dim room with large soft lights. Metal shows nothing but its surroundings, so this is most of the look. */
function studio() {
  const room = new Scene();
  room.background = new Color("#a9b0b7");
  const softbox = (width: number, height: number, power: number, x: number, y: number, z: number) => {
    const panel = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ color: new Color(power, power, power * 1.02), side: 2 }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  };
  softbox(9, 5, 5.5, -1, 8, -3);
  softbox(3, 8, 4.5, -9, 3, 2);
  softbox(2, 8, 3, 9, 3, -2);
  softbox(8, 2, 1.6, 0, 2.5, 10);
  // A dark floor gives the edges something to stand out against.
  const floor = new Mesh(new PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: "#8a9299" }));
  floor.position.y = -4;
  room.add(floor);
  return room;
}

function discard(scene: Scene) {
  scene.traverse((item) => {
    if (!(item instanceof Mesh)) return;
    item.geometry.dispose();
    for (const material of [item.material].flat() as Material[]) {
      for (const value of Object.values(material)) if (value instanceof Texture) value.dispose();
      material.dispose();
    }
  });
}

export type Film = Awaited<ReturnType<typeof createFilm>>;

export async function createFilm(canvas: HTMLCanvasElement, copy: ScreenCopy) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const baker = new PMREMGenerator(renderer);
  const room = studio();
  const surroundings = baker.fromScene(room, 0.03);
  scene.environment = surroundings.texture;
  scene.environmentIntensity = 0.95;
  discard(room);
  baker.dispose();

  const light = new DirectionalLight("#ffffff", 2);
  light.position.set(-3.2, 8, 3.4);
  light.target.position.set(0.4, 0.8, 0);
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  Object.assign(light.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 });
  light.shadow.radius = 12;
  light.shadow.bias = -0.0004;
  light.shadow.normalBias = 0.012;
  scene.add(light, light.target);

  const { laptop, pose } = createLaptop(copy, getComputedStyle(canvas).fontFamily);
  const contact = new Mesh(new PlaneGeometry(5.6, 5.3).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: contactShadow(), transparent: true, depthWrite: false }));
  contact.position.y = -0.004;
  laptop.add(contact);
  const table = new Mesh(new PlaneGeometry(30, 30).rotateX(-Math.PI / 2), new ShadowMaterial({ color: "#14181d", opacity: 0.11 }));
  table.position.y = -0.006;
  table.receiveShadow = true;
  scene.add(laptop, table);

  const camera = new PerspectiveCamera(FOV, 1, 1, 40);

  const film = {
    resize(width: number, height: number) {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // A square in the middle is always in view, whatever the shape of the canvas. The still picture relies on it.
      const half = Math.tan((FOV * Math.PI) / 360) / Math.min(1, camera.aspect);
      camera.fov = (Math.atan(half) * 360) / Math.PI;
      camera.updateProjectionMatrix();
    },
    render(progress: number) {
      const now = poseAt(progress);
      pose(now);
      // The parts stack their shadows as they rise, so each one weighs less.
      table.material.opacity = 0.12 - 0.022 * now.displayLift;
      const { height, distance, x, y } = now.camera;
      camera.position.set(x, y + Math.sin(height) * distance, Math.cos(height) * distance);
      camera.lookAt(x, y, 0);
      renderer.render(scene, camera);
    },
    dispose() {
      discard(scene);
      surroundings.dispose();
      renderer.dispose();
    },
  };
  // Prepare every part before it is first seen, so nothing stutters mid-scroll.
  pose(poseAt(0.58));
  await renderer.compileAsync(scene, camera);
  return film;
}
