'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Text } from '@react-three/drei';
import * as THREE from 'three';
import { Theme } from '@/stores/themeStore';

interface SpiralProps {
    theme: Theme;
}

export default function Spiral({ theme }: SpiralProps) {
    const groupRef = useRef<THREE.Group>(null);

    // Generate particles
    const particles = useMemo(() => {
        const temp = [];
        const count = 60;
        for (let i = 0; i < count; i++) {
            const z = -(i / count) * 50; // Spread along Z from 0 to -50
            const radius = 2 + Math.random() * 3; // Random radius
            const angle = i * 0.5; // Spiral angle
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const scale = Math.random() * 0.5 + 0.2;
            const shapeType = Math.floor(Math.random() * 3); // 0: Box, 1: Sphere, 2: Octahedron
            temp.push({ position: [x, y, z] as [number, number, number], scale, shapeType, rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number] });
        }
        return temp;
    }, []);

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.z += delta * 0.1; // Rotate the whole spiral
            // Optional: Move particles forward/backward for "traveling" effect
        }
    });

    const MaterialComponent = () => {
        if (theme === 'liquid') {
            return (
                <MeshTransmissionMaterial
                    backside
                    samples={4}
                    thickness={0.5}
                    chromaticAberration={0.1}
                    anisotropy={0.1}
                    distortion={0.1}
                    distortionScale={0.1}
                    temporalDistortion={0.1}
                    color="#a5b4fc"
                />
            );
        } else if (theme === 'neon') {
            return <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2} toneMapped={false} />;
        } else {
            return <meshStandardMaterial color="#3b82f6" />;
        }
    };

    return (
        <group ref={groupRef}>
            {particles.map((p, i) => (
                <mesh key={i} position={p.position} rotation={p.rotation} scale={p.scale}>
                    {p.shapeType === 0 && <boxGeometry />}
                    {p.shapeType === 1 && <sphereGeometry args={[1, 16, 16]} />}
                    {p.shapeType === 2 && <octahedronGeometry />}
                    <MaterialComponent />
                </mesh>
            ))}
        </group>
    );
}
