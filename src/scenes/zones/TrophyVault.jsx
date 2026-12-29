import { useRef, memo, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import { useAchievements } from '../../utils/usePortfolioData';
import useGameStore from '../../store/gameStore';
import * as THREE from 'three';

export const TrophyVault = memo(function TrophyVault({ position = [0, 0, -25] }) {
    const { achievements } = useAchievements();
    const openModal = useGameStore((state) => state.openModal);

    // Memoize materials
    const wallMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a15"
            emissive="#ffcc00"
            emissiveIntensity={0.05}
        />
    ), []);

    const floorMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0810"
            emissive="#ffcc00"
            emissiveIntensity={0.02}
        />
    ), []);

    return (
        <group position={position}>
            {/* Zone Label */}
            <Text
                position={[0, 8, 0]}
                fontSize={0.6}
                color="#ffcc00"
                anchorX="center"
            >
                TROPHY VAULT
                <meshBasicMaterial color="#ffcc00" toneMapped={false} />
            </Text>

            {/* Vault Walls */}
            <mesh position={[0, 4, -5]} matrixAutoUpdate={false}>
                <boxGeometry args={[16, 8, 0.5]} />
                {wallMaterial}
            </mesh>
            <mesh position={[-8, 4, 0]} matrixAutoUpdate={false}>
                <boxGeometry args={[0.5, 8, 10]} />
                {wallMaterial}
            </mesh>
            <mesh position={[8, 4, 0]} matrixAutoUpdate={false}>
                <boxGeometry args={[0.5, 8, 10]} />
                {wallMaterial}
            </mesh>

            {/* Vault Floor */}
            <mesh position={[0, 0.01, -2.5]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <planeGeometry args={[16, 10]} />
                {floorMaterial}
            </mesh>

            {/* Achievement Badges */}
            {achievements.map((achievement, index) => {
                const x = (index - (achievements.length - 1) / 2) * 4;
                return (
                    <AchievementBadge
                        key={index}
                        achievement={achievement}
                        position={[x, 4, -3]}
                        onClick={() => openModal('achievement', achievement)}
                    />
                );
            })}

            {/* Ceiling Light */}
            <pointLight position={[0, 7, -2]} color="#ffcc00" intensity={5} distance={15} />
            <pointLight position={[-5, 5, -2]} color="#ffcc00" intensity={2} distance={8} />
            <pointLight position={[5, 5, -2]} color="#ffcc00" intensity={2} distance={8} />
        </group>
    );
});

const AchievementBadge = memo(function AchievementBadge({ achievement, position, onClick }) {
    const badgeRef = useRef();

    // Memoize materials
    const pedestalMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#1a1a2e"
            emissive="#ffcc00"
            emissiveIntensity={0.3}
        />
    ), []);

    const frameMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#ffcc00"
            emissive="#ffcc00"
            emissiveIntensity={0.8}
            metalness={0.8}
            roughness={0.2}
        />
    ), []);

    const innerGlowMaterial = useMemo(() => (
        <meshBasicMaterial
            color="#ffcc00"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
        />
    ), []);

    const interactionMaterial = useMemo(() => (
        <meshBasicMaterial transparent opacity={0} />
    ), []);

    useFrame((state) => {
        if (badgeRef.current) {
            badgeRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3;
        }
    });

    return (
        <group position={position}>
            {/* Badge Pedestal */}
            <mesh position={[0, -2, 0]} matrixAutoUpdate={false}>
                <cylinderGeometry args={[0.5, 0.7, 0.3, 6]} />
                {pedestalMaterial}
            </mesh>

            {/* Holographic Badge */}
            <Float speed={2} floatIntensity={0.3}>
                <group ref={badgeRef}>
                    {/* Badge Frame */}
                    <mesh>
                        <torusGeometry args={[1, 0.1, 12, 24]} />
                        {frameMaterial}
                    </mesh>

                    {/* Inner Glow */}
                    <mesh>
                        <circleGeometry args={[0.9, 24]} />
                        {innerGlowMaterial}
                    </mesh>

                    {/* Achievement Title */}
                    <Text
                        position={[0, -1.5, 0]}
                        fontSize={0.15}
                        color="#ffcc00"
                        anchorX="center"
                        maxWidth={2}
                    >
                        {achievement.title}
                        <meshBasicMaterial color="#ffcc00" toneMapped={false} />
                    </Text>

                    {/* Date */}
                    <Text
                        position={[0, -1.9, 0]}
                        fontSize={0.1}
                        color="#888888"
                        anchorX="center"
                    >
                        {achievement.date}
                    </Text>
                </group>
            </Float>

            {/* Spotlight */}
            <spotLight
                position={[0, 3, 2]}
                target-position={position}
                angle={0.5}
                penumbra={0.5}
                intensity={1}
                color="#ffcc00"
            />

            {/* Interaction Zone */}
            <mesh
                position={[0, 0, 0]}
                visible={false}
                onClick={onClick}
                onPointerEnter={() => { document.body.style.cursor = 'pointer'; }}
                onPointerLeave={() => { document.body.style.cursor = 'default'; }}
            >
                <sphereGeometry args={[1.5, 6, 6]} />
                {interactionMaterial}
            </mesh>
        </group>
    );
});

export default TrophyVault;
