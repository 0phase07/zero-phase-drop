import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// 3D "0" — the brand mark as an object whose pupil follows the visitor.
// To show a real garment later: pass modelUrl="/models/your-piece.glb" (GLB/GLTF in public/models).
const damp = THREE.MathUtils.damp;

function squircle(r = 1.4, e = 0.5) {
  const g = new THREE.SphereGeometry(r, 96, 72);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).divideScalar(r);
    const f = (x) => Math.sign(x) * Math.pow(Math.abs(x), e);
    p.setXYZ(i, f(v.x) * r * 1.12, f(v.y) * r, v.z * r * 0.55);
  }
  g.computeVertexNormals();
  return g;
}

function Eye({ progress }) {
  const g = useRef(null);
  const pupil = useRef(null);
  const geo = useMemo(() => squircle(), []);
  useFrame((s, dt) => {
    const p = progress?.get?.() ?? 0;
    g.current.rotation.y = damp(g.current.rotation.y, s.pointer.x * 0.45 + p * Math.PI * 1.5, 3.5, dt);
    g.current.rotation.x = damp(g.current.rotation.x, -s.pointer.y * 0.3, 3.5, dt);
    g.current.position.y = Math.sin(s.clock.elapsedTime * 0.8) * 0.08;
    pupil.current.position.x = damp(pupil.current.position.x, s.pointer.x * 0.42, 6, dt);
    pupil.current.position.y = damp(pupil.current.position.y, s.pointer.y * 0.3, 6, dt);
  });
  return (
    <group ref={g}>
      <mesh geometry={geo} castShadow><meshStandardMaterial color="#ffffff" roughness={0.32} metalness={0.05} /></mesh>
      <mesh ref={pupil} position={[0, 0, 0.74]} scale={[0.46, 0.27, 0.1]}><sphereGeometry args={[1, 48, 32]} /><meshStandardMaterial color="#050507" roughness={0.15} /></mesh>
    </group>
  );
}

function Rings() {
  const a = useRef(null);
  const b = useRef(null);
  useFrame((s, dt) => { a.current.rotation.z += dt * 0.12; b.current.rotation.z -= dt * 0.08; });
  return (
    <>
      <mesh ref={a} rotation={[1.25, 0.2, 0]}><torusGeometry args={[2.7, 0.008, 8, 200]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.7} /></mesh>
      <mesh ref={b} rotation={[1.0, -0.5, 0]}><torusGeometry args={[3.3, 0.006, 8, 200]} /><meshBasicMaterial color="#3170F5" /></mesh>
    </>
  );
}

function Debris({ count = 14 }) {
  const ref = useRef(null);
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({ r: 2.4 + (i % 4) * 0.45, a: (i / count) * Math.PI * 2, y: ((i * 37) % 10) / 10 - 0.5, s: 0.06 + ((i * 13) % 5) * 0.03, c: i % 3 === 0 ? "#ffffff" : "#3170F5" })), [count]);
  useFrame((s) => {
    ref.current.rotation.y = s.clock.elapsedTime * 0.1;
    ref.current.rotation.x = damp(ref.current.rotation.x, s.pointer.y * 0.2, 2, 0.016);
  });
  return (
    <group ref={ref}>
      {items.map((it, i) => (
        <mesh key={i} position={[Math.cos(it.a) * it.r, it.y * 2.2, Math.sin(it.a) * it.r]} rotation={[it.a, it.a * 2, 0]}>
          <boxGeometry args={[it.s, it.s, it.s]} />
          <meshStandardMaterial color={it.c} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function GLBModel({ url }) {
  const [obj, setObj] = useState(null);
  useEffect(() => {
    let alive = true;
    import("three/examples/jsm/loaders/GLTFLoader.js").then(({ GLTFLoader }) => {
      new GLTFLoader().load(url, (g) => { if (alive) setObj(g.scene); }, undefined, () => {});
    });
    return () => { alive = false; };
  }, [url]);
  return obj ? <primitive object={obj} /> : null;
}

export const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
};

export default function Scene3D({ progress, modelUrl, small = false }) {
  return (
    <Canvas dpr={small ? [1, 1.25] : [1, 1.75]} camera={{ position: [0, 0, 7], fov: 40 }} gl={{ antialias: true, alpha: true }} data-testid="scene-3d-canvas">
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 6]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#3170F5" />
      {modelUrl ? <GLBModel url={modelUrl} /> : <Eye progress={progress} />}
      <Rings />
      <Debris count={small ? 8 : 14} />
    </Canvas>
  );
}
