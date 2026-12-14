"use client";

import { useEffect, useRef, useState } from "react";
import { GEAR } from "./gear-shape";
import { GearSolid } from "./GearLine";

// The hero scene: the banner gear, extruded and lit like Yoav's cover (glossy coral on
// black, a red rim from behind), a smaller gear meshing behind it, and a TSL background
// (a coral glow behind the gears, film grain). three r187, WebGPURenderer (falls back to
// WebGL 2 on its own). Every motion is a function of t. Reduced motion: one still frame.

type Props = { className?: string };

export default function GearScene({ className }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        const THREE = await import("three/webgpu");
        const { screenUV, vec2, vec3, float, length, smoothstep, hash, time, uniform } = await import("three/tsl");
        if (disposed) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const renderer = new THREE.WebGPURenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.NeutralToneMapping;
        await renderer.init();
        if (disposed) { renderer.dispose(); return; }
        el.appendChild(renderer.domElement);
        renderer.domElement.setAttribute("aria-hidden", "true");

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
        camera.position.set(0, 0, 16);

        // Background shader: near-black ground, a coral glow centred on the gears, grain.
        const glowAt = uniform(new THREE.Vector2(0.7, 0.5));
        const aspect = uniform(1);
        const p = screenUV.sub(glowAt).mul(vec2(aspect, 1));
        const glow = float(1).sub(smoothstep(0.0, 0.62, length(p))).pow(2.2);
        const ground = vec3(0.0035, 0.0035, 0.004);
        const coral = vec3(0.62, 0.08, 0.05);
        const grain = hash(screenUV.mul(vec2(1731.0, 977.0)).add(time.mul(24).floor())).sub(0.5).mul(0.018);
        scene.backgroundNode = ground.add(coral.mul(glow).mul(0.55)).add(grain);

        // Gear geometry from the shared shape.
        const g = GEAR;
        const extrude = { depth: 0.42, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 6, curveSegments: 48 };
        const parts: InstanceType<typeof THREE.ExtrudeGeometry>[] = [];
        const hub = new THREE.Shape();
        hub.absarc(0, 0, g.hubOuter, 0, Math.PI * 2, false);
        const hole = new THREE.Path();
        hole.absarc(0, 0, g.hubInner, 0, Math.PI * 2, true);
        hub.holes.push(hole);
        parts.push(new THREE.ExtrudeGeometry(hub, extrude));
        const armTo = g.forkAt - g.forkInner * 0.9;
        for (let i = 0; i < g.arms; i++) {
          const a = (i / g.arms) * Math.PI * 2;
          const arm = new THREE.Shape();
          const w = g.armWidth / 2;
          arm.moveTo(g.armFrom, -w); arm.lineTo(armTo, -w); arm.lineTo(armTo, w); arm.lineTo(g.armFrom, w); arm.closePath();
          const armGeo = new THREE.ExtrudeGeometry(arm, extrude);
          armGeo.rotateZ(a);
          parts.push(armGeo);
          const fork = new THREE.Shape();
          const a0 = g.forkGap / 2, a1 = Math.PI * 2 - g.forkGap / 2;
          fork.absarc(0, 0, g.forkOuter, a0, a1, false);
          fork.absarc(0, 0, g.forkInner, a1, a0, true);
          fork.closePath();
          const forkGeo = new THREE.ExtrudeGeometry(fork, extrude);
          forkGeo.translate(g.forkAt, 0, 0);
          forkGeo.rotateZ(a);
          parts.push(forkGeo);
        }
        parts.forEach((pg) => pg.translate(0, 0, -extrude.depth / 2));

        const makeGear = (color: string, roughness: number) => {
          const mat = new THREE.MeshPhysicalMaterial({ color, roughness, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.14 });
          const group = new THREE.Group();
          parts.forEach((pg) => group.add(new THREE.Mesh(pg, mat)));
          return { group, mat };
        };
        const big = makeGear("#ec5f4a", 0.34);
        const small = makeGear("#c9432f", 0.42);
        const tiny = makeGear("#7a2418", 0.5);
        small.group.scale.setScalar(0.52);
        tiny.group.scale.setScalar(0.3);
        const rig = new THREE.Group();
        rig.add(big.group, small.group, tiny.group);
        small.group.position.set(-2.6, -2.55, -1.6);
        tiny.group.position.set(2.7, 2.1, -2.4);
        scene.add(rig);

        // Light like the cover: warm key from the front left, red rim from behind right.
        scene.add(new THREE.AmbientLight("#ffffff", 0.35));
        const key = new THREE.DirectionalLight("#fff3ec", 3.2);
        key.position.set(-6, 5, 9);
        const fill = new THREE.DirectionalLight("#ffd2c4", 0.9);
        fill.position.set(4, -3, 6);
        const rim = new THREE.DirectionalLight("#ff3b1f", 6);
        rim.position.set(7, 2, -6);
        const rim2 = new THREE.DirectionalLight("#ff7a5c", 3);
        rim2.position.set(-6, -4, -5);
        scene.add(key, fill, rim, rim2);

        // Pointer parallax, eased.
        const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
        const onMove = (e: PointerEvent) => {
          target.x = (e.clientX / window.innerWidth - 0.5) * 2;
          target.y = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

        const layout = () => {
          const w = el.clientWidth, h = el.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          aspect.value = w / h;
          const wide = w / h > 1.15;
          // world width visible at z=0
          const halfW = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
          const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
          rig.position.set(wide ? halfW * 0.62 : halfW * 0.28, wide ? -0.2 : halfH * 0.5, 0);
          rig.scale.setScalar(wide ? 0.9 : Math.min(0.5, (halfW * 2) / 9));
          glowAt.value.set(wide ? 0.79 : 0.62, wide ? 0.5 : 0.76);
        };
        layout();
        const ro = new ResizeObserver(layout);
        ro.observe(el);

        const ratio = g.hubOuter / (g.hubOuter * 0.52);
        const draw = (t: number) => {
          cur.x += (target.x - cur.x) * 0.05;
          cur.y += (target.y - cur.y) * 0.05;
          big.group.rotation.z = -t * 0.22;
          small.group.rotation.z = t * 0.22 * ratio + 0.26;
          tiny.group.rotation.z = -t * 0.22 * 3.3;
          rig.rotation.y = -0.38 + Math.sin(t * 0.31) * 0.06 + cur.x * 0.16;
          rig.rotation.x = 0.16 + Math.sin(t * 0.23) * 0.04 + cur.y * 0.1;
          renderer.render(scene, camera);
        };

        let visible = true;
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
        io.observe(el);
        const t0 = performance.now();
        if (reduce) {
          draw(2.2);
        } else {
          renderer.setAnimationLoop(() => { if (visible) draw((performance.now() - t0) / 1000); });
        }
        el.dataset.ready = "1";

        cleanup = () => {
          renderer.setAnimationLoop(null);
          window.removeEventListener("pointermove", onMove);
          ro.disconnect();
          io.disconnect();
          parts.forEach((pg) => pg.dispose());
          [big, small, tiny].forEach((x) => x.mat.dispose());
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch (err) {
        console.warn("gear scene unavailable", err);
        if (!disposed) setFailed(true);
      }
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div ref={host} className={className}>
      {failed ? <GearSolid className="pa-gear-fallback" /> : null}
    </div>
  );
}
