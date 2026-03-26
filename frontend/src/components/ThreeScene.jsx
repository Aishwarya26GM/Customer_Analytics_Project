import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';

const Particles = () => {
  const mesh = useRef();
  
  useFrame((state, delta) => {
    mesh.current.rotation.x -= delta / 10;
    mesh.current.rotation.y -= delta / 15;
  });

  return (
    <group ref={mesh}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
};

const AbstractShape = () => {
    const mesh = useRef();
    
    useFrame((state, delta) => {
        mesh.current.rotation.x += delta * 0.2;
        mesh.current.rotation.y += delta * 0.3;
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={mesh} position={[4, 0, -5]} scale={1.5}>
                <torusKnotGeometry args={[1, 0.3, 128, 32]} />
                <meshStandardMaterial 
                    color="#6366f1" 
                    wireframe 
                    transparent 
                    opacity={0.3}
                />
            </mesh>
            <mesh position={[4, 0, -5]} scale={1.5}>
                <icosahedronGeometry args={[1.5, 0]} />
                <meshStandardMaterial 
                    color="#ec4899" 
                    transparent 
                    opacity={0.1}
                    wireframe
                />
            </mesh>
        </Float>
    );
};

const ThreeScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
      <Particles />
      <AbstractShape />
    </Canvas>
  );
};

export default ThreeScene;
