import { useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { PRODUCTS, type Product } from '@/data/products';

function createTubeLabelTexture(product: Product): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = product.tubeColorHex;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.fillStyle = '#fffef9';
  ctx.textAlign = 'center';
  for (const cx of [256, 768]) {
    ctx.font = '50px Georgia, serif';
    ctx.fillText('WellHealth', cx, 98);
    ctx.save();
    ctx.translate(cx + 46, 476);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '137px Georgia, serif';
    ctx.fillText(product.shortName, 0, 0, 594);
    ctx.restore();
    ctx.font = '46px Georgia, serif';
    ctx.fillText(product.flavour.replace(' Flavour', ''), cx, 870, 276);
    ctx.font = '600 28px sans-serif';
    ctx.fillText(product.tabletCount + ' TABLETS', cx, 952);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function EffervescentTubeMesh({ product }: { product: Product }) {
  const labelTexture = useMemo(() => createTubeLabelTexture(product), [product]);

  useEffect(() => {
    return () => {
      labelTexture.dispose();
    };
  }, [labelTexture]);

  return (
    <group rotation={[0, Math.PI / 2, -0.08]} scale={[0.6, 1, 0.6]}>
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.76, 0.76, 3.3, 48]} />
        <meshStandardMaterial map={labelTexture} roughness={0.48} />
      </mesh>
      <mesh position={[0, -1.78, 0]}>
        <cylinderGeometry args={[0.76, 0.7, 0.1, 48]} />
        <meshStandardMaterial color={product.tubeColorHex} />
      </mesh>
      <mesh position={[0, 1.73, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.36, 48]} />
        <meshStandardMaterial color={product.capColorHex} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function Tube3DViewer({ product, className }: { product: Product; className: string }) {
  const [lost, setLost] = useState(false);
  if (lost) return <p>3D is unavailable. Choose a photo below.</p>;

  const tubes = product.comboItems
    ? PRODUCTS.filter(p => product.comboItems?.some(item => item.startsWith(p.shortName)))
    : [product];

  return (
    <div className={className} aria-label="Drag to rotate the tube">
      <Canvas
        frameloop="demand"
        dpr={[1, 1.35]}
        camera={{ position: [0, 0.4, 7], fov: 36 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setLost(true), { once: true });
        }}
      >
        <ambientLight intensity={1.65} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} />
        <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#FFF3E0" />
        {tubes.map((tube, index) => (
          <group key={tube.slug} position={[(index - (tubes.length - 1) / 2) * 1.18, 0, 0]}>
            <EffervescentTubeMesh product={tube} />
          </group>
        ))}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping={false}
          minPolarAngle={Math.PI / 2.8}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
    </div>
  );
}
