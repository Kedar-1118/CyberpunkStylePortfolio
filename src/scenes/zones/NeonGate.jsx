import { memo, useMemo } from 'react';
import { Text, Float } from '@react-three/drei';
import { useProfile } from '../../utils/usePortfolioData';

// Memoized NeonGate - Float component handles animation, no useFrame needed
export const NeonGate = memo(function NeonGate({ position = [0, 0, 0] }) {
    const { profile } = useProfile();

    // Memoize materials
    const archMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#111"
            emissive="#00ffff"
            emissiveIntensity={0.3}
        />
    ), []);

    const topBeamMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#111"
            emissive="#ff00ff"
            emissiveIntensity={0.5}
        />
    ), []);

    const cyanNeonMaterial = useMemo(() => (
        <meshBasicMaterial color="#00ffff" />
    ), []);

    const magentaNeonMaterial = useMemo(() => (
        <meshBasicMaterial color="#ff00ff" />
    ), []);

    const groundGlowMaterial = useMemo(() => (
        <meshBasicMaterial color="#00ffff" opacity={0.1} transparent />
    ), []);

    return (
        <group position={position}>
            {/* Gateway Arch Left */}
            <mesh position={[-4, 4, 0]} matrixAutoUpdate={false}>
                <boxGeometry args={[0.5, 8, 0.5]} />
                {archMaterial}
            </mesh>

            {/* Gateway Arch Right */}
            <mesh position={[4, 4, 0]} matrixAutoUpdate={false}>
                <boxGeometry args={[0.5, 8, 0.5]} />
                {archMaterial}
            </mesh>

            {/* Top Beam */}
            <mesh position={[0, 8.25, 0]} matrixAutoUpdate={false}>
                <boxGeometry args={[9, 0.5, 0.5]} />
                {topBeamMaterial}
            </mesh>

            {/* Neon Strips */}
            <mesh position={[-4, 4, 0.3]} matrixAutoUpdate={false}>
                <boxGeometry args={[0.1, 8, 0.1]} />
                {cyanNeonMaterial}
            </mesh>
            <mesh position={[4, 4, 0.3]} matrixAutoUpdate={false}>
                <boxGeometry args={[0.1, 8, 0.1]} />
                {cyanNeonMaterial}
            </mesh>
            <mesh position={[0, 8.25, 0.3]} matrixAutoUpdate={false}>
                <boxGeometry args={[8.5, 0.1, 0.1]} />
                {magentaNeonMaterial}
            </mesh>

            {/* Floating Name Hologram - Float handles animation */}
            <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
                <group position={[0, 6, 0]}>
                    <Text
                        fontSize={1.2}
                        color="#00ffff"
                        anchorX="center"
                        anchorY="middle"
                    >
                        {profile?.name || 'DEVELOPER'}
                        <meshBasicMaterial color="#00ffff" toneMapped={false} />
                    </Text>

                    <Text
                        position={[0, -1.2, 0]}
                        fontSize={0.4}
                        color="#ff00ff"
                        anchorX="center"
                        anchorY="middle"
                    >
                        {profile?.role || 'COMPUTER SCIENCE • DEVELOPER'}
                        <meshBasicMaterial color="#ff00ff" toneMapped={false} />
                    </Text>
                </group>
            </Float>

            {/* Ground Light */}
            <pointLight position={[0, 0.5, 0]} color="#00ffff" intensity={2} distance={10} />

            {/* Welcome Text on Ground */}
            <mesh position={[0, 0.01, 3]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <planeGeometry args={[6, 2]} />
                {groundGlowMaterial}
            </mesh>
        </group>
    );
});

export default NeonGate;
