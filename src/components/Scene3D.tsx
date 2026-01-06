import { Canvas } from '@react-three/fiber';
import { Float, Stars, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { Suspense } from 'react';

const FloatingGlobe = () => {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1, 64, 64]} scale={2.5}>
        <MeshDistortMaterial
          color="#D4AF37"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const FloatingRings = () => {
  return (
    <>
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[3, 1, -2]} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1, 0.1, 16, 100]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh position={[-3, -1, -1]} rotation={[0, Math.PI / 3, Math.PI / 4]}>
          <torusGeometry args={[0.8, 0.08, 16, 100]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>
      <Float speed={1} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[2, -2, 0]} rotation={[Math.PI / 6, Math.PI / 4, 0]}>
          <torusGeometry args={[0.6, 0.06, 16, 100]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>
    </>
  );
};

const Scene3D = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#1e3a5f" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            color="#D4AF37"
          />
          <FloatingGlobe />
          <FloatingRings />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene3D;
