import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { type Product } from '@/data/products';

function createTubeLabelTexture(product: Product): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const isLightBody = product.tubeColorHex.toLowerCase() === '#f3ede2';
  const bodyColor = product.tubeColorHex;
  const textColor = isLightBody ? '#132E24' : '#FAF7F2';
  const subColor = isLightBody ? 'rgba(19,46,36,0.72)' : 'rgba(250,247,242,0.82)';

  ctx.fillStyle = bodyColor;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle top white band like WellHealth tubes
  ctx.fillStyle = '#FAF7F2';
  ctx.fillRect(0, 0, 1024, 210);
  ctx.fillStyle = product.accentHex;
  ctx.fillRect(0, 206, 1024, 10);

  // Brand mark on both front & back faces
  for (const cx of [256, 768]) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#132E24';
    ctx.font = '600 44px Georgia, serif';
    ctx.fillText('WellHealth', cx, 118);
    ctx.fillStyle = '#5A615D';
    ctx.font = '500 18px sans-serif';
    ctx.fillText('PHARMA & WELLNESS', cx, 154);

    // Product title
    ctx.fillStyle = textColor;
    ctx.font = '600 72px Georgia, serif';
    const labelName = product.shortName.length > 14 ? product.shortName.split(' ')[0] : product.shortName;
    ctx.fillText(labelName, cx, 420);

    ctx.fillStyle = subColor;
    ctx.font = '500 22px sans-serif';
    ctx.fillText('EFFERVESCENT TABLETS', cx, 470);

    // Divider line
    ctx.fillStyle = isLightBody ? product.accentHex : 'rgba(250,247,242,0.45)';
    ctx.fillRect(cx - 110, 505, 220, 3);

    // Ingredients list
    ctx.fillStyle = textColor;
    ctx.font = '400 24px sans-serif';
    product.ingredients.slice(0, 4).forEach((ing, idx) => {
      const clean = ing.replace(/^1×\s*/, '').slice(0, 30);
      ctx.fillText(clean, cx, 575 + idx * 42);
    });

    // Flavour pill
    ctx.fillStyle = isLightBody ? product.accentHex : 'rgba(250,247,242,0.92)';
    const pillW = 240;
    const pillH = 54;
    ctx.beginPath();
    ctx.roundRect(cx - pillW / 2, 775, pillW, pillH, 27);
    ctx.fill();
    ctx.fillStyle = isLightBody ? '#FAF7F2' : '#132E24';
    ctx.font = '600 22px sans-serif';
    ctx.fillText(product.flavour, cx, 810);

    // Count
    ctx.fillStyle = textColor;
    ctx.font = '600 28px sans-serif';
    ctx.fillText(`${product.tabletCount} TABLETS`, cx, 895);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function EffervescentTubeMesh({ product }: { product: Product }) {
  const groupRef = useRef<THREE.Group>(null);
  const labelTexture = useMemo(() => createTubeLabelTexture(product), [product]);

  useEffect(() => {
    return () => {
      labelTexture.dispose();
    };
  }, [labelTexture]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  const ridges = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2);
  }, []);

  return (
    <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.28}>
      <group ref={groupRef} rotation={[0.04, -0.35, 0.05]}>
        {/* Main tube body */}
        <mesh castShadow receiveShadow position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.76, 0.76, 3.3, 64, 1, false]} />
          <meshStandardMaterial
            map={labelTexture}
            roughness={0.34}
            metalness={0.06}
          />
        </mesh>

        {/* Bottom rim */}
        <mesh position={[0, -1.78, 0]} castShadow>
          <cylinderGeometry args={[0.76, 0.7, 0.14, 48]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.3} metalness={0.05} />
        </mesh>

        {/* Cap neck collar */}
        <mesh position={[0, 1.56, 0]}>
          <cylinderGeometry args={[0.79, 0.77, 0.12, 48]} />
          <meshStandardMaterial color={product.capColorHex} roughness={0.28} metalness={0.08} />
        </mesh>

        {/* Main moisture-lock cap */}
        <mesh position={[0, 1.78, 0]} castShadow>
          <cylinderGeometry args={[0.82, 0.82, 0.36, 48]} />
          <meshStandardMaterial color={product.capColorHex} roughness={0.25} metalness={0.06} />
        </mesh>

        {/* Ribbed grip ridges on cap */}
        {ridges.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.815, 1.78, Math.sin(angle) * 0.815]}
            rotation={[0, -angle, 0]}
          >
            <boxGeometry args={[0.03, 0.28, 0.04]} />
            <meshStandardMaterial color={product.capColorHex} roughness={0.35} />
          </mesh>
        ))}

        {/* Small floating fizz spheres */}
        {[
          [1.25, -0.9, 0.35, 0.12],
          [-1.3, 0.4, 0.2, 0.09],
          [1.1, 1.1, -0.4, 0.08],
          [-1.05, -1.1, -0.35, 0.1],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[r, 24, 24]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transmission={0.78}
              roughness={0.08}
              thickness={0.3}
              ior={1.33}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export function Tube3DViewer({
  product,
  className = 'h-[420px] w-full',
}: {
  product: Product;
  className?: string;
}) {
  const [webglError, setWebglError] = useState(false);

  if (webglError) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl overflow-hidden ${className}`}
        style={{ backgroundColor: product.tintBgHex }}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#132E24]/10 ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, #FAF7F2 0%, ${product.tintBgHex} 100%)`,
      }}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 6.2], fov: 36 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setWebglError(true));
        }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.35}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#FFF3E0" />
        <EffervescentTubeMesh product={product} />
        <Environment preset="studio" />
        <ContactShadows
          position={[0, -2.05, 0]}
          opacity={0.32}
          scale={7}
          blur={2.4}
          far={4}
          color="#132E24"
        />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.8}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
      <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#132E24]/82 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#FAF7F2]">
        Drag to rotate 3D concept tube
      </p>
    </div>
  );
}
