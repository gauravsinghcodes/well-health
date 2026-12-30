import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type SceneProps = {
  accentHex: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
};

function EffervescentMotes({ accentHex, pointerRef }: SceneProps) {
  const count = 95;
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, speeds, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phs = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
      spd[i] = 0.16 + Math.random() * 0.34;
      phs[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, speeds: spd, phases: phs };
  }, []);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const yIdx = i * 3 + 1;
      arr[yIdx] += speeds[i] * delta * 0.55;
      arr[i * 3] += Math.sin(t * 0.35 + phases[i]) * delta * 0.06;
      if (arr[yIdx] > 5.4) arr[yIdx] = -5.4;
    }
    attr.needsUpdate = true;
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      pointerRef.current.x * 0.14,
      0.03
    );
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      -pointerRef.current.y * 0.09,
      0.03
    );
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.075}
        color={accentHex}
        transparent
        opacity={0.48}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function OrbitalRings({ accentHex, pointerRef }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.22 + 0.18,
        0.035
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointerRef.current.y * 0.16 + 0.12,
        0.035
      );
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.05;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.035;
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = Math.sin(t * 0.2) * 0.22;
      ring3Ref.current.rotation.z += delta * 0.025;
    }
  });

  return (
    <group ref={groupRef} position={[2.6, 0.15, -2.4]}>
      {/* Outer luminous ring */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.65, 0.22, 0]}>
        <torusGeometry args={[4.4, 0.014, 16, 140]} />
        <meshBasicMaterial color="#F3D8BE" transparent opacity={0.22} />
      </mesh>

      {/* Mid accent ring */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3.1, -0.35, 0.4]}>
        <torusGeometry args={[3.35, 0.018, 16, 128]} />
        <meshBasicMaterial color={accentHex} transparent opacity={0.36} />
      </mesh>

      {/* Inner tilted fine ring */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 1.9, 0.55, -0.25]}>
        <torusGeometry args={[2.45, 0.012, 12, 96]} />
        <meshBasicMaterial color="#FAF7F2" transparent opacity={0.2} />
      </mesh>

      {/* Sculpted orbital glass node beads */}
      <mesh position={[3.3, 0.5, 0.4]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial color={accentHex} roughness={0.25} metalness={0.35} />
      </mesh>
      <mesh position={[-2.9, -1.1, 0.8]}>
        <sphereGeometry args={[0.09, 20, 20]} />
        <meshStandardMaterial color="#F3D8BE" roughness={0.2} metalness={0.5} />
      </mesh>
      <mesh position={[1.1, 2.35, -0.6]}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshStandardMaterial color="#FAF7F2" roughness={0.2} metalness={0.4} />
      </mesh>
    </group>
  );
}

function TranslucentBubbles({ pointerRef }: { pointerRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const ref = useRef<THREE.Group>(null);
  const items = useMemo(
    () => [
      { pos: [4.8, 1.8, -1.8] as [number, number, number], r: 0.46, speed: 0.45 },
      { pos: [-4.6, -1.6, -2.5] as [number, number, number], r: 0.34, speed: 0.35 },
      { pos: [0.4, 2.5, -2.8] as [number, number, number], r: 0.28, speed: 0.55 },
      { pos: [5.4, -1.9, -2.2] as [number, number, number], r: 0.24, speed: 0.6 },
    ],
    []
  );

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((child, i) => {
      child.position.y = items[i].pos[1] + Math.sin(t * items[i].speed + i * 1.4) * 0.32;
    });
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      pointerRef.current.x * 0.3,
      0.03
    );
  });

  return (
    <group ref={ref}>
      {items.map((item, idx) => (
        <mesh key={idx} position={item.pos}>
          <sphereGeometry args={[item.r, 32, 32]} />
          <meshPhysicalMaterial
            color="#F3D8BE"
            transparent
            opacity={0.14}
            roughness={0.12}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      ))}
    </group>
  );
}

export function HeroOrreryCanvas({
  accentHex,
  pointerRef,
}: SceneProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-95">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setFailed(true));
        }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 6]} intensity={1.1} color="#FFF3E0" />
        <pointLight position={[2.8, 0.5, 1.2]} intensity={1.2} color={accentHex} distance={10} />
        <OrbitalRings accentHex={accentHex} pointerRef={pointerRef} />
        <EffervescentMotes accentHex={accentHex} pointerRef={pointerRef} />
        <TranslucentBubbles pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
