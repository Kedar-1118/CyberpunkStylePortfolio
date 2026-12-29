import { Suspense, memo, useMemo } from 'react';
import { Physics, RigidBody } from '@react-three/rapier';
import { Sky, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';

import Player from '../player/Player';
import RainEffect from '../components/RainEffect';
import PostProcessing from '../components/PostProcessing';

// Zones
import NeonGate from './zones/NeonGate';
import IdentityTerminal from './zones/IdentityTerminal';
import SkillCoreDistrict from './zones/SkillCoreDistrict';
import MegaStructureZone from './zones/MegaStructureZone';
import CareerAlley from './zones/CareerAlley';
import TrophyVault from './zones/TrophyVault';
import NetworkHub from './zones/NetworkHub';

export function CyberCity() {
    return (
        <>
            {/* Environment */}
            <color attach="background" args={['#050510']} />
            <fog attach="fog" args={['#050510', 20, 80]} />

            {/* Lighting */}
            <ambientLight intensity={0.1} />
            <directionalLight position={[10, 20, 10]} intensity={0.3} color="#8888ff" />

            {/* Skybox with Stars - reduced count for performance */}
            <Stars
                radius={100}
                depth={50}
                count={1500}
                factor={4}
                saturation={0.5}
                fade
            />

            {/* Rain Effect - reduced count handled in component */}
            <RainEffect count={1500} area={60} />

            {/* Post Processing */}
            <PostProcessing />

            {/* Physics World */}
            <Physics gravity={[0, -9.81, 0]}>
                {/* Player */}
                <Player position={[0, 2, 5]} />

                {/* Ground */}
                <Ground />

                {/* City Elements */}
                <CityElements />
            </Physics>

            {/* Portfolio Zones */}
            <NeonGate position={[0, 0, 0]} />
            <IdentityTerminal position={[15, 0, 5]} />
            <SkillCoreDistrict position={[-15, 0, 15]} />
            <MegaStructureZone position={[20, 0, 25]} />
            <CareerAlley position={[-20, 0, -15]} />
            <TrophyVault position={[0, 0, -30]} />
            <NetworkHub position={[25, 0, -15]} />
        </>
    );
}

// Memoized Ground component - static, never needs re-render
const Ground = memo(function Ground() {
    // Memoize materials to prevent recreation
    const groundMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a15"
            roughness={0.8}
            metalness={0.2}
        />
    ), []);

    const gridMaterial = useMemo(() => (
        <meshBasicMaterial
            color="#00ffff"
            wireframe
            transparent
            opacity={0.03}
        />
    ), []);

    return (
        <>
            {/* Main Ground - Collision */}
            <RigidBody type="fixed" colliders="cuboid">
                <mesh position={[0, -0.5, 0]} receiveShadow>
                    <boxGeometry args={[200, 1, 200]} />
                    {groundMaterial}
                </mesh>
            </RigidBody>

            {/* Ground Grid Pattern - reduced segments for performance */}
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <planeGeometry args={[200, 200, 50, 50]} />
                {gridMaterial}
            </mesh>

            {/* Path Lights */}
            <StreetLights />
        </>
    );
});

// Memoized StreetLights - static positions, computed once
const StreetLights = memo(function StreetLights() {
    const lights = useMemo(() => {
        return [...Array(20)].map((_, i) => {
            const angle = (i / 20) * Math.PI * 2;
            const radius = 35;
            return {
                key: i,
                position: [
                    Math.cos(angle) * radius,
                    0,
                    Math.sin(angle) * radius
                ]
            };
        });
    }, []);

    return (
        <>
            {lights.map(({ key, position }) => (
                <StreetLight key={key} position={position} />
            ))}
        </>
    );
});

// Memoized StreetLight component
const StreetLight = memo(function StreetLight({ position }) {
    // Memoize materials
    const poleMaterial = useMemo(() => (
        <meshStandardMaterial color="#1a1a2e" />
    ), []);

    const housingMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a15"
            emissive="#00ffff"
            emissiveIntensity={0.5}
        />
    ), []);

    return (
        <group position={position}>
            {/* Pole */}
            <mesh position={[0, 3, 0]}>
                <cylinderGeometry args={[0.05, 0.08, 6, 6]} />
                {poleMaterial}
            </mesh>

            {/* Light Housing */}
            <mesh position={[0, 6, 0]}>
                <boxGeometry args={[0.3, 0.15, 0.3]} />
                {housingMaterial}
            </mesh>

            {/* Light */}
            <pointLight position={[0, 5.5, 0]} color="#00ffff" intensity={1} distance={10} />
        </group>
    );
});

// Memoized CityElements - computed once, never re-rendered
const CityElements = memo(function CityElements() {
    // Pre-compute buildings once with useMemo
    const buildings = useMemo(() => {
        const result = [];
        for (let i = 0; i < 30; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = 50 + Math.random() * 30;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const height = 10 + Math.random() * 30;
            const width = 3 + Math.random() * 5;
            // Pre-determine emissive color to avoid random in render
            const emissive = Math.random() > 0.5 ? "#00ffff" : "#ff00ff";

            result.push({
                key: i,
                position: [x, height / 2, z],
                size: [width, height, width],
                emissive
            });
        }
        return result;
    }, []);

    return (
        <>
            {buildings.map(({ key, position, size, emissive }) => (
                <mesh key={key} position={position} matrixAutoUpdate={false}>
                    <boxGeometry args={size} />
                    <meshStandardMaterial
                        color="#0a0a20"
                        emissive={emissive}
                        emissiveIntensity={0.05}
                    />
                </mesh>
            ))}
        </>
    );
});

export default CyberCity;
