import { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import { useSkills } from '../../utils/usePortfolioData';
import useGameStore from '../../store/gameStore';
import * as THREE from 'three';

export const SkillCoreDistrict = memo(function SkillCoreDistrict({ position = [-15, 0, 15] }) {
    const { skills } = useSkills();
    const openModal = useGameStore((state) => state.openModal);

    const categoryColors = useMemo(() => ({
        frontend: '#00ffff',
        backend: '#ff00ff',
        ai: '#ffff00',
        devops: '#00ff88',
        gamedev: '#ff6600',
    }), []);

    // Memoize materials
    const coreMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#1a1a2e"
            emissive="#ff00ff"
            emissiveIntensity={0.5}
            wireframe
        />
    ), []);

    const ringMaterial = useMemo(() => (
        <meshBasicMaterial color="#ff00ff" opacity={0.1} transparent side={THREE.DoubleSide} />
    ), []);

    return (
        <group position={position}>
            {/* Zone Label */}
            <Text
                position={[0, 8, 0]}
                fontSize={0.6}
                color="#ff00ff"
                anchorX="center"
            >
                SKILL CORE DISTRICT
                <meshBasicMaterial color="#ff00ff" toneMapped={false} />
            </Text>

            {/* Central Core */}
            <mesh position={[0, 3, 0]} matrixAutoUpdate={false}>
                <octahedronGeometry args={[1.5, 0]} />
                {coreMaterial}
            </mesh>

            {/* Skill Orbs */}
            {skills.map((skill, index) => {
                const angle = (index / skills.length) * Math.PI * 2;
                const radius = 5;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                const size = 0.3 + (skill.level / 100) * 0.4;
                const color = categoryColors[skill.category] || '#00ffff';

                return (
                    <SkillOrb
                        key={skill.name}
                        skill={skill}
                        position={[x, 3 + Math.sin(angle * 2) * 0.5, z]}
                        size={size}
                        color={color}
                        onClick={() => openModal('skill', skill)}
                    />
                );
            })}

            {/* Ground Circle */}
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <ringGeometry args={[4, 6, 24]} />
                {ringMaterial}
            </mesh>

            {/* Lights */}
            <pointLight position={[0, 5, 0]} color="#ff00ff" intensity={5} distance={15} />
        </group>
    );
});

const SkillOrb = memo(function SkillOrb({ skill, position, size, color, onClick }) {
    const meshRef = useRef();

    // Memoize material
    const orbMaterial = useMemo(() => (
        <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.9}
        />
    ), [color]);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
        }
    });

    return (
        <group position={position}>
            <Float speed={2} floatIntensity={0.3}>
                <mesh
                    ref={meshRef}
                    onClick={onClick}
                    onPointerEnter={(e) => {
                        document.body.style.cursor = 'pointer';
                        e.stopPropagation();
                    }}
                    onPointerLeave={() => {
                        document.body.style.cursor = 'default';
                    }}
                >
                    <icosahedronGeometry args={[size, 0]} />
                    {orbMaterial}
                </mesh>

                {/* Skill Name */}
                <Text
                    position={[0, size + 0.4, 0]}
                    fontSize={0.2}
                    color={color}
                    anchorX="center"
                >
                    {skill.name}
                    <meshBasicMaterial color={color} toneMapped={false} />
                </Text>
            </Float>

            {/* Glow Light */}
            <pointLight color={color} intensity={0.5} distance={3} />
        </group>
    );
});

export default SkillCoreDistrict;
