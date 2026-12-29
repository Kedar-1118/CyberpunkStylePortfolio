import { useRef, useState, memo, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import { useProfile, useEducation } from '../../utils/usePortfolioData';
import useGameStore from '../../store/gameStore';

export const IdentityTerminal = memo(function IdentityTerminal({ position = [15, 0, 0] }) {
    const { profile } = useProfile();
    const { education } = useEducation();
    const terminalRef = useRef();
    const openModal = useGameStore((state) => state.openModal);
    const setInteraction = useGameStore((state) => state.setInteraction);

    // Memoize materials
    const baseMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a15"
            emissive="#00ffff"
            emissiveIntensity={0.1}
        />
    ), []);

    const screenFrameMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a20"
            emissive="#00ffff"
            emissiveIntensity={0.2}
        />
    ), []);

    const screenMaterial = useMemo(() => (
        <meshBasicMaterial color="#001020" />
    ), []);

    const trimMaterial = useMemo(() => (
        <meshBasicMaterial color="#00ffff" opacity={0.3} transparent />
    ), []);

    const decorMaterial = useMemo(() => (
        <meshBasicMaterial color="#ff00ff" />
    ), []);

    const interactionMaterial = useMemo(() => (
        <meshBasicMaterial transparent opacity={0} />
    ), []);

    // Optimized useFrame with delta
    useFrame((state, delta) => {
        if (terminalRef.current) {
            terminalRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
        }
    });

    const handleInteract = () => {
        openModal('about', { bio: profile?.bio, education });
    };

    return (
        <group position={position}>
            {/* Zone Label */}
            <Text
                position={[0, 6, 0]}
                fontSize={0.5}
                color="#00ffff"
                anchorX="center"
            >
                IDENTITY TERMINAL
                <meshBasicMaterial color="#00ffff" toneMapped={false} />
            </Text>

            {/* Terminal Base */}
            <mesh position={[0, 1, 0]}>
                <cylinderGeometry args={[1.5, 2, 2, 6]} />
                {baseMaterial}
            </mesh>

            {/* Terminal Screen */}
            <group ref={terminalRef} position={[0, 3, 0]}>
                <mesh>
                    <boxGeometry args={[3, 2, 0.2]} />
                    {screenFrameMaterial}
                </mesh>

                {/* Screen Content */}
                <mesh position={[0, 0, 0.11]}>
                    <planeGeometry args={[2.8, 1.8]} />
                    {screenMaterial}
                </mesh>

                {/* Terminal Text */}
                <Text
                    position={[0, 0.5, 0.12]}
                    fontSize={0.15}
                    color="#00ff00"
                    anchorX="center"
                    maxWidth={2.6}
                >
                    {`> IDENTITY: ${profile?.name || 'UNKNOWN'}`}
                </Text>
                <Text
                    position={[0, 0.1, 0.12]}
                    fontSize={0.12}
                    color="#00ffff"
                    anchorX="center"
                    maxWidth={2.6}
                >
                    {`> LOCATION: ${profile?.location || 'UNKNOWN'}`}
                </Text>
                <Text
                    position={[0, -0.3, 0.12]}
                    fontSize={0.1}
                    color="#888888"
                    anchorX="center"
                    maxWidth={2.6}
                >
                    {'> PRESS [E] TO ACCESS BIO'}
                </Text>
            </group>

            {/* Neon Trim */}
            <mesh position={[0, 3, 0.15]} matrixAutoUpdate={false}>
                <boxGeometry args={[3.2, 2.2, 0.05]} />
                {trimMaterial}
            </mesh>

            {/* Floating Decoration */}
            <mesh position={[2, 4, 0]} rotation={[0, 0, Math.PI / 4]} matrixAutoUpdate={false}>
                <boxGeometry args={[0.3, 0.3, 0.3]} />
                {decorMaterial}
            </mesh>

            {/* Light */}
            <pointLight position={[0, 4, 2]} color="#00ffff" intensity={3} distance={8} />

            {/* Interaction Zone (invisible) */}
            <mesh
                position={[0, 1, 2]}
                visible={false}
                onClick={handleInteract}
                onPointerEnter={() => setInteraction({ action: 'ACCESS IDENTITY DATA' }, true)}
                onPointerLeave={() => setInteraction(null, false)}
            >
                <boxGeometry args={[4, 4, 2]} />
                {interactionMaterial}
            </mesh>
        </group>
    );
});

export default IdentityTerminal;
