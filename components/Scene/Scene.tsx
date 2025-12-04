'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import Spiral from './Spiral';
import { useThemeStore } from '@/stores/themeStore';
import { Suspense } from 'react';

export default function Scene() {
    const { currentTheme } = useThemeStore();

    return (
        <div className="fixed inset-0 -z-10">
            <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
                <Suspense fallback={null}>
                    <color attach="background" args={[currentTheme === 'neon' ? '#0f172a' : currentTheme === 'liquid' ? '#e0e7ff' : '#ffffff']} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} />
                    <Spiral theme={currentTheme} />
                    <Environment preset={currentTheme === 'neon' ? 'city' : 'warehouse'} />
                    {/* <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} /> */}
                </Suspense>
            </Canvas>
        </div>
    );
}
