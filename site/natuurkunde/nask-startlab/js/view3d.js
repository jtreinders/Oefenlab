// Wordt uitsluitend via import() geladen als de leerling 3D kiest.
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CHANGES } from "./data.js";
export function create3D(host, state, onPick = () => {}, onFail = () => {}) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0xf3f6fb);
  host.append(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(5, 4.5, 7);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.4, 0);
  controls.enableDamping = false;
  controls.minDistance = 3;
  controls.maxDistance = 15;
  scene.add(new T.HemisphereLight(0xffffff, 0x8b9bae, 2.4));
  const light = new T.DirectionalLight(0xffffff, 2.5);
  light.position.set(4, 7, 6);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  Object.assign(light.shadow.camera, {
    left: -6,
    right: 6,
    top: 6,
    bottom: -6,
    near: 0.1,
    far: 20,
  });
  scene.add(light);
  const floor = new T.Mesh(
    new T.PlaneGeometry(12, 9),
    new T.MeshStandardMaterial({ color: 0xe6edf4, roughness: 1 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.position.y = -0.04;
  scene.add(floor);
  let root = new T.Group();
  scene.add(root);
  let current = state,
    dead = false;
  const mat = (color, opacity = 1) =>
    new T.MeshStandardMaterial({
      color,
      transparent: opacity < 1,
      opacity,
      roughness: 0.8,
      metalness: 0,
      side: T.DoubleSide,
      depthWrite: opacity === 1,
    });
  function mesh(geometry, color, x, y, z = 0, opacity = 1, parent = root) {
    const m = new T.Mesh(geometry, mat(color, opacity));
    m.position.set(x, y, z);
    m.castShadow = opacity === 1;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  const cyl = (r, h, color, x, y, z = 0, opacity = 1, parent = root) =>
    mesh(
      new T.CylinderGeometry(r, r, h, 32, 1, opacity < 1),
      color,
      x,
      y,
      z,
      opacity,
      parent,
    );
  const box = (w, h, d, c, x, y, z = 0, parent = root) =>
    mesh(new T.BoxGeometry(w, h, d), c, x, y, z, 1, parent);
  const ball = (r, c, x, y, z = 0, parent = root) =>
    mesh(new T.SphereGeometry(r, 16, 12), c, x, y, z, 1, parent);
  function label(text, x, y, z = 0, size = 0.35) {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 100;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#16233b";
    ctx.font = "bold 36px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(text, 320, 60);
    const texture = new T.CanvasTexture(canvas);
    const sp = new T.Sprite(
      new T.SpriteMaterial({ map: texture, depthTest: false }),
    );
    sp.position.set(x, y, z);
    sp.scale.set(size * 6.4, size, 1);
    root.add(sp);
  }
  function glass(r, h, y) {
    const side = cyl(r, h, 0xa2cbe1, 0, y, 0, 0.28);
    for (const yy of [y - h / 2, y + h / 2]) {
      const ring = new T.Mesh(
        new T.TorusGeometry(r, 0.012, 8, 48),
        mat(0x55647e),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = yy;
      root.add(ring);
    }
    const base = mesh(
      new T.CircleGeometry(r, 32),
      0xa2cbe1,
      0,
      y - h / 2,
      0,
      0.3,
    );
    base.rotation.x = -Math.PI / 2;
    return side;
  }
  function material(id) {
    if (id === "maatcilinder") {
      glass(0.28, 2.8, 1.65);
      cyl(0.26, 1.3, 0x79b9dd, 0, 0.9, 0, 0.85);
      cyl(0.6, 0.12, 0x71849a, 0, 0.15);
      for (let i = 0; i < 10; i++)
        box(
          i % 2 ? 0.13 : 0.23,
          0.025,
          0.02,
          0x16233b,
          0.18,
          0.45 + i * 0.25,
          0.27,
        );
    } else if (id === "bekerglas") {
      glass(0.9, 2, 1.15);
      cyl(0.87, 0.85, 0x79b9dd, 0, 0.6, 0, 0.85);
      const lip = new T.Mesh(
        new T.TorusGeometry(0.9, 0.025, 8, 48),
        mat(0x16233b),
      );
      lip.rotation.x = Math.PI / 2;
      lip.position.y = 2.15;
      root.add(lip);
      box(0.22, 0.06, 0.4, 0xa2cbe1, 0.82, 2.15, 0);
    } else if (id === "erlenmeyer") {
      mesh(
        new T.CylinderGeometry(0.25, 0.95, 1.7, 32, 1, true),
        0xa2cbe1,
        0,
        1.05,
        0,
        0.32,
      );
      glass(0.25, 0.7, 2.25);
      mesh(
        new T.CylinderGeometry(0.55, 0.9, 0.8, 32),
        0x79b9dd,
        0,
        0.65,
        0,
        0.8,
      );
    } else if (id === "kookkolf") {
      mesh(new T.SphereGeometry(0.9, 32, 24), 0xa2cbe1, 0, 1.15, 0, 0.3);
      glass(0.23, 1.25, 2.4);
      mesh(
        new T.SphereGeometry(
          0.85,
          24,
          16,
          0,
          Math.PI * 2,
          Math.PI / 2,
          Math.PI / 2,
        ),
        0x79b9dd,
        0,
        1.15,
        0,
        0.8,
      );
    } else if (id === "reageerbuis") {
      glass(0.3, 2.5, 1.7);
      mesh(
        new T.SphereGeometry(
          0.3,
          24,
          16,
          0,
          Math.PI * 2,
          Math.PI / 2,
          Math.PI / 2,
        ),
        0xa2cbe1,
        0,
        0.45,
        0,
        0.32,
      );
      cyl(0.27, 0.9, 0x79b9dd, 0, 0.9, 0, 0.85);
    } else if (id === "knijper") {
      const a = box(0.2, 2.6, 0.3, 0xdac39e, -0.17, 1.6);
      a.rotation.z = -0.17;
      const b = box(0.2, 2.6, 0.3, 0xdac39e, 0.17, 1.6);
      b.rotation.z = 0.17;
      cyl(0.2, 0.25, 0x71849a, 0, 1.3).rotation.x = Math.PI / 2;
    } else if (id === "borstel") {
      cyl(0.035, 2.5, 0x71849a, 0, 1.7);
      cyl(0.25, 0.9, 0xeee1b8, 0, 0.65);
      for (let i = 0; i < 15; i++) {
        const m = cyl(0.015, 0.7, 0x7a5a12, 0, 0.25 + i * 0.06);
        m.rotation.z = Math.PI / 2;
      }
    } else if (id === "rek") {
      box(2.4, 0.15, 0.9, 0xdac39e, 0, 1.25);
      box(2.4, 0.15, 0.9, 0xdac39e, 0, 0.2);
      for (const x of [-1, 1]) box(0.12, 1.1, 0.6, 0xdac39e, x, 0.75);
      for (const x of [-0.75, 0, 0.75]) {
        cyl(0.16, 1.9, 0xa2cbe1, x, 1.15, 0, 0.4);
        cyl(0.13, 0.5, 0x79b9dd, x, 0.5);
      }
    } else if (["statief", "voet", "klem"].includes(id)) {
      if (id !== "klem") box(2, 0.2, 1.3, 0x71849a, 0, 0.2);
      if (id === "statief") {
        cyl(0.06, 3.3, 0x71849a, -0.4, 1.9);
        box(1.3, 0.08, 0.08, 0x71849a, 0.2, 2.3);
      }
      if (id !== "voet") {
        box(0.1, 0.7, 0.08, 0x71849a, 0.8, 2.3);
        box(0.6, 0.08, 0.08, 0x71849a, 1, 2.6);
        box(0.6, 0.08, 0.08, 0x71849a, 1, 2);
      }
    } else if (id === "brander") burner({ gas: 55, air: 45 });
  }
  function burner(s) {
    box(1.8, 0.15, 1.2, 0x71849a, 0, 0.2);
    cyl(0.16, 0.7, 0x71849a, 0, 0.55);
    const chimney13=cyl(0.27, 1.6, 0xa2cbe1, 0, 1.65, 0, s.cutaway ? 0.25 : 0.65);
    if(s.practicum13 && s.parts13)chimney13.userData.pick='chimney';
    const collar13=cyl(0.38, 0.12, 0x71849a, 0, 0.9);
    if(s.practicum13 && s.parts13)collar13.userData.pick='air';
    const airDial = box(0.42, 0.04, 0.06, 0x16233b, 0, 0.98);
    airDial.rotation.y = (s.air * Math.PI) / 50;
    if(s.practicum13 && s.parts13) {
      airDial.userData.pick='air';
      for(const x of [-.28,.28]) {
        const opening=mesh(new T.CircleGeometry(.10,20),0x16233b,x,1.12,0);
        opening.rotation.y=x<0?-Math.PI/2:Math.PI/2;opening.userData.pick='openings';
      }
    }
    cyl(0.08, 0.35, 0xc2410c, 0, 0.82, 0, s.cutaway ? 1 : 0.6);
    const dial = cyl(0.19, 0.1, 0xc2410c, 0.6, 0.5, 0.2);
    if(s.practicum13 && s.parts13)dial.userData.pick='gas';
    dial.rotation.x = Math.PI / 2;
    dial.rotation.z = (s.gas * Math.PI) / 50;
    box(0.05, 0.27, 0.03, 0x16233b, 0.6, 0.5, 0.27).rotation.z =
      (-s.gas * Math.PI) / 50;
    const pipe = cyl(0.07, 0.8, 0xc2410c, 0.4, 0.45);
    if(s.practicum13 && s.parts13)pipe.userData.pick='feed';
    pipe.rotation.z = Math.PI / 2;
    if (s.gas) {
      const h = 0.5 + s.gas * 0.012 + Math.sin((s.progress || 0) * 30) * 0.04;
      mesh(
        new T.ConeGeometry(0.28, h, 32),
        s.air < 20 ? 0xdf9619 : 0x347ada,
        0,
        2.45 + h / 2,
      );
      mesh(
        new T.ConeGeometry(0.13, h * 0.55, 24),
        s.air < 20 ? 0xffe6a3 : 0xaed7ff,
        0,
        2.45 + h * 0.25,
        0.2,
      );
    }
    for (let i = 0; i < 5; i++) {
      ball(
        0.045,
        0xc2410c,
        0,
        0.55 + ((i / 5 + (s.progress || 0)) % 1) * 1.8,
        0.04,
      );
      if (s.air > 0) {
        ball(
          0.045,
          0x1d4fd8,
          -1 + ((i / 5 + (s.progress || 0)) % 1) * 0.8,
          0.95,
        );
        ball(
          0.045,
          0x1d4fd8,
          1 - ((i / 5 + (s.progress || 0)) % 1) * 0.8,
          0.95,
        );
      }
    }
  }
  function instrument(s) {
    // Alleen de maatcilinder heeft ruimtelijke meerwaarde: volume, gebogen oppervlak en ooghoogte.
    material("maatcilinder");
    const level = 0.25 + s.value * 0.025;
    root.children
      .filter(
        (o) =>
          o.geometry?.type === "CylinderGeometry" &&
          o.material?.color.getHex() === 0x79b9dd,
      )
      .forEach((o) => {
        o.scale.y = (s.value * 0.025) / 1.3;
        o.position.y = 0.25 + (s.value * 0.025) / 2;
      });
    root.children
      .filter((o) => o.geometry?.type === "BoxGeometry")
      .forEach((o) => {
        o.geometry.dispose();
        o.material.dispose();
        root.remove(o);
      });
    const meniscus = [
      new T.Vector2(0, 0),
      new T.Vector2(0.08, 0.004),
      new T.Vector2(0.16, 0.015),
      new T.Vector2(0.26, 0.04),
    ];
    mesh(new T.LatheGeometry(meniscus, 32), 0x79b9dd, 0, level, 0, 0.85);
    for (let n = 0; n <= 100; n += 2) {
      box(
        n % 10 ? 0.1 : 0.2,
        0.015,
        0.02,
        0x16233b,
        0.2,
        0.25 + n * 0.025,
        0.27,
      );
      if (n % 20 === 0) label(String(n), 0.65, 0.25 + n * 0.025, 0.2, 0.16);
    }
    label("mL", 0, 3.3, 0, 0.25);
  }
  function change(s) {
    const c = CHANGES.find((x) => x.id === s.change) || CHANGES[0],
      p = s.progress || 0;
    if (c.chemical) {
      if (c.phase === "rust")
        box(3, 0.4, 0.5, p < 0.5 ? 0x99aaba : 0xa74924, 0, 1.2);
      else {
        box(2, 0.4, 0.5, p < 0.5 ? 0x7a5a12 : 0x55647e, 0, 0.7);
        if (p > 0.2)
          mesh(new T.ConeGeometry(0.5, p * 2, 24), 0xdf9619, 0, 1 + p);
      }
      label(p < 0.5 ? c.before : c.after, 0, 3.2, 0, 0.25);
    } else {
      const phase =
        p < 0.5 ? (c.id === "smelten" ? "solid" : "liquid") : c.phase;
      for (let k = 0; k < 24; k++) {
        const x =
            phase === "gas"
              ? -2 + ((k * 17) % 39) / 10
              : -1.2 +
                (k % 4) * 0.8 +
                Math.sin(k + p * 10) * (phase === "solid" ? 0 : 0.12),
          y =
            phase === "gas"
              ? 0.4 + ((k * 13) % 30) / 10
              : 0.5 +
                Math.floor(k / 8) * (phase === "solid" ? 0.75 : 0.6) +
                (phase === "liquid" ? Math.cos(k + p * 10) * 0.12 : 0),
          z =
            phase === "gas"
              ? -1.3 + ((k * 11) % 25) / 10
              : (Math.floor(k / 4) % 2) * 0.9 -
                0.45 +
                (phase === "liquid" ? Math.sin(k * 2 + p * 10) * 0.15 : 0);
        ball(0.13, 0xc2410c, x, y, z);
        ball(0.075, 0x1d4fd8, x - 0.13, y + 0.1, z);
        ball(0.075, 0x1d4fd8, x + 0.13, y + 0.1, z);
      }
      label("Dezelfde waterdeeltjes", 0, 3.3, 0, 0.3);
    }
  }
  function disposeRoot() {
    root.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) {
        const list = Array.isArray(o.material) ? o.material : [o.material];
        list.forEach((m) => {
          m.map?.dispose();
          m.dispose();
        });
      }
    });
    scene.remove(root);
  }
  function render() {
    if (dead || document.hidden) return;
    const rect = host.getBoundingClientRect();
    renderer.setSize(Math.max(rect.width, 1), Math.max(rect.height, 1), false);
    camera.aspect = Math.max(rect.width, 1) / Math.max(rect.height, 1);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function update(s) {
    current = s;
    disposeRoot();
    root = new T.Group();
    scene.add(root);
    if (s.kind === "collection") {
      const original = root;
      for (const [i, id] of s.materials.entries()) {
        root = new T.Group();
        material(id);
        root.scale.setScalar(0.62);
        root.position.x = -2.4 + i * 1.6;
        root.traverse((o) => {
          if (o.isMesh) o.userData.pick = id;
        });
        original.add(root);
        root = original;
        label(String(i + 1), -2.4 + i * 1.6, 0.1, 0.6, 0.3);
      }
      root = original;
    } else if (s.kind === "bench") {
      const original = root;
      for (const [id, x] of [
        ["bekerglas", -2],
        ["brander", 0],
        ["maatcilinder", 2],
      ]) {
        root = new T.Group();
        material(id);
        root.scale.setScalar(0.85);
        root.position.x = x;
        if(s.practicum13)root.traverse(o=>{if(o.isMesh)o.userData.pick=id;});
        original.add(root);
      }
      root = original;
    } else if (s.kind === "material") material(s.material);
    else if (s.kind === "burner") burner(s);
    else if (s.kind === "instrument") instrument(s);
    else if (s.kind === "change") change(s);
    else material("bekerglas");
    root.traverse((o) => {
      if (o.isMesh && !o.userData.pick)
        o.userData.pick = s.material || s.instrument || "brander";
    });
    render();
  }
  controls.update();
  controls.addEventListener("change", render);
  const observer = new ResizeObserver(render);
  observer.observe(host);
  const pointer = (e) => {
    const r = renderer.domElement.getBoundingClientRect(),
      ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        (-(e.clientY - r.top) / r.height) * 2 + 1,
      ),
      camera,
    );
    const hit = ray
      .intersectObjects(root.children, true)
      .find((h) => h.object.userData.pick);
    if (hit) onPick(hit.object.userData.pick);
  };
  renderer.domElement.addEventListener("click", pointer);
  const lost = (e) => {
    e.preventDefault();
    onFail();
  };
  renderer.domElement.addEventListener("webglcontextlost", lost);
  update(current);
  return {
    update,
    move(action) {
      if (action === "home") {
        camera.position.set(5, 4.5, 7);
        controls.target.set(0, 1.4, 0);
      } else {
        const d = camera.position.clone().sub(controls.target);
        if (action === "left" || action === "right")
          d.applyAxisAngle(
            new T.Vector3(0, 1, 0),
            action === "left" ? 0.2 : -0.2,
          );
        else d.multiplyScalar(action === "in" ? 0.85 : 1.15);
        camera.position.copy(controls.target).add(d);
      }
      controls.update();
      render();
    },
    destroy() {
      dead = true;
      observer.disconnect();
      controls.dispose();
      disposeRoot();
      floor.geometry.dispose();
      floor.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
