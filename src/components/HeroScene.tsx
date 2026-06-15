import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  useGLTF,
  Center,
  Html,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/models/cyborg.glb";

const isMobile =
  typeof navigator !== "undefined" &&
  /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return (
      !!window.WebGLRenderingContext &&
      !!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/** Loaded cyborg model — centered, scaled, follows the pointer, gentle idle. */
function Cyborg() {
  const root = useRef<THREE.Group>(null!);
  const { scene } = useGLTF(MODEL_URL);
  const { pointer } = useThree();

  // Clone once and give the shell a sleeker metallic finish.
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat) {
          mat.metalness = 0.7;
          mat.roughness = 0.35;
          mat.envMapIntensity = 1;
        }
      }
    });
    return clone;
  }, [scene]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const targetY = pointer.x * 0.5 + Math.sin(t * 0.25) * 0.12;
    root.current.rotation.y += (targetY - root.current.rotation.y) * 0.05;
    root.current.rotation.x += (-pointer.y * 0.12 - root.current.rotation.x) * 0.05;
  });

  return (
    <Float speed={1.0} rotationIntensity={0.12} floatIntensity={0.5}>
      <group ref={root} position={[0, -0.2, 0]} rotation={[0, Math.PI, 0]}>
        {/* Center auto-centers the mesh on its bounding box; scale fits ~4 units tall */}
        <Center>
          <primitive object={model} scale={0.36} />
        </Center>
      </group>
    </Float>
  );
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="r3f-loader">{progress.toFixed(0)}%</div>
    </Html>
  );
}

export default function HeroScene() {
  if (typeof window !== "undefined" && !hasWebGL()) {
    return <div className="scene-fallback" aria-hidden />;
  }
  return (
    <div className="hero-canvas">
      <Canvas
        camera={{ position: [0, 0.4, 6], fov: 42 }}
        dpr={isMobile ? 1 : [1, 2]}
        performance={{ min: 0.5 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={<Loader />}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[3, 5, 4]} intensity={1.8} />
          {/* rim lights: kick the edges so the dark shell reads against the bg */}
          <directionalLight position={[-5, 3, -4]} intensity={2.2} color="#8ea2ff" />
          <directionalLight position={[4, 1, -3]} intensity={1.4} color="#6e5cff" />
          <spotLight position={[0, 6, 3]} intensity={1.0} angle={0.6} penumbra={1} />
          <Cyborg />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
