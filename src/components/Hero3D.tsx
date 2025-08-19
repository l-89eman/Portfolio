import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const sphereRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      sphereRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={sphereRef} args={[1.5, 100, 200]} scale={1.2}>
        <MeshDistortMaterial
          color="#fbbf24"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const GeometricShapes = () => {
  const shapes = useMemo(() => {
    const shapeArray = [];
    for (let i = 0; i < 10; i++) {
      shapeArray.push({
        position: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        ] as [number, number, number],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ] as [number, number, number],
        scale: Math.random() * 0.5 + 0.5
      });
    }
    return shapeArray;
  }, []);

  return (
    <>
      {shapes.map((shape, index) => (
        <Float key={index} speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
          <mesh position={shape.position} rotation={shape.rotation} scale={shape.scale}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? "#3b82f6" : "#fbbf24"}
              transparent
              opacity={0.6}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
};

const Hero3D = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#fbbf24" />
        
        <AnimatedSphere />
        <GeometricShapes />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default Hero3D;