import { useRef, memo, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { useExperience } from '../../utils/usePortfolioData';
import useGameStore from '../../store/gameStore';

export const CareerAlley = memo(function CareerAlley({ position = [-20, 0, -15] }) {
    const { experience } = useExperience();
    const openModal = useGameStore((state) => state.openModal);

    // Memoize materials
    const pathMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#001a11"
            emissive="#00ff88"
            emissiveIntensity={0.1}
        />
    ), []);

    const lineMaterial = useMemo(() => (
        <meshBasicMaterial color="#00ff88" transparent opacity={0.5} />
    ), []);

    // Pre-compute path lengths
    const pathLength = experience.length * 8 + 4;

    return (
        <group position={position}>
            {/* Zone Label */}
            <Text
                position={[0, 6, 0]}
                fontSize={0.6}
                color="#00ff88"
                anchorX="center"
            >
                CAREER ALLEY
                <meshBasicMaterial color="#00ff88" toneMapped={false} />
            </Text>

            {/* Glowing Path */}
            <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <planeGeometry args={[4, pathLength]} />
                {pathMaterial}
            </mesh>

            {/* Center Line */}
            <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <planeGeometry args={[0.1, pathLength]} />
                {lineMaterial}
            </mesh>

            {/* Experience Checkpoints */}
            {experience.map((exp, index) => (
                <ExperienceCheckpoint
                    key={index}
                    experience={exp}
                    position={[0, 0, index * 8 - (experience.length * 4) + 4]}
                    index={index}
                    onClick={() => openModal('experience', exp)}
                />
            ))}

            {/* Path Lights */}
            {[...Array(experience.length * 2 + 1)].map((_, i) => (
                <pointLight
                    key={i}
                    position={[0, 1, i * 4 - experience.length * 4]}
                    color="#00ff88"
                    intensity={0.5}
                    distance={5}
                />
            ))}
        </group>
    );
});

const ExperienceCheckpoint = memo(function ExperienceCheckpoint({ experience, position, index, onClick }) {
    const checkpointRef = useRef();

    // Memoize materials
    const markerMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#00ff88"
            emissive="#00ff88"
            emissiveIntensity={1}
        />
    ), []);

    const baseMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a1510"
            emissive="#00ff88"
            emissiveIntensity={0.2}
        />
    ), []);

    const panelMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a1510"
            emissive="#00ff88"
            emissiveIntensity={0.1}
        />
    ), []);

    const connectorMaterial = useMemo(() => (
        <meshBasicMaterial color="#00ff88" />
    ), []);

    const interactionMaterial = useMemo(() => (
        <meshBasicMaterial transparent opacity={0} />
    ), []);

    useFrame((state) => {
        if (checkpointRef.current) {
            checkpointRef.current.rotation.y = state.clock.elapsedTime * 0.5;
        }
    });

    return (
        <group position={position}>
            {/* Checkpoint Marker */}
            <mesh ref={checkpointRef} position={[0, 2, 0]}>
                <octahedronGeometry args={[0.5, 0]} />
                {markerMaterial}
            </mesh>

            {/* Checkpoint Base */}
            <mesh position={[0, 0.5, 0]}>
                <cylinderGeometry args={[0.8, 1, 1, 6]} />
                {baseMaterial}
            </mesh>

            {/* Info Panel - Left Side */}
            <group position={[-3, 2, 0]}>
                <mesh matrixAutoUpdate={false}>
                    <boxGeometry args={[2.5, 2, 0.1]} />
                    {panelMaterial}
                </mesh>

                {/* Company Name */}
                <Text
                    position={[0, 0.5, 0.06]}
                    fontSize={0.2}
                    color="#00ff88"
                    anchorX="center"
                    maxWidth={2.3}
                >
                    {experience.company}
                    <meshBasicMaterial color="#00ff88" toneMapped={false} />
                </Text>

                {/* Role */}
                <Text
                    position={[0, 0, 0.06]}
                    fontSize={0.15}
                    color="#88ffbb"
                    anchorX="center"
                    maxWidth={2.3}
                >
                    {experience.role}
                </Text>

                {/* Period */}
                <Text
                    position={[0, -0.5, 0.06]}
                    fontSize={0.12}
                    color="#666666"
                    anchorX="center"
                >
                    {experience.period}
                </Text>
            </group>

            {/* Connecting Line */}
            <mesh position={[-1.5, 2, 0]} rotation={[0, 0, Math.PI / 2]} matrixAutoUpdate={false}>
                <cylinderGeometry args={[0.02, 0.02, 1.5, 6]} />
                {connectorMaterial}
            </mesh>

            {/* Interaction Zone */}
            <mesh
                position={[0, 2, 0]}
                visible={false}
                onClick={onClick}
                onPointerEnter={() => { document.body.style.cursor = 'pointer'; }}
                onPointerLeave={() => { document.body.style.cursor = 'default'; }}
            >
                <sphereGeometry args={[2, 6, 6]} />
                {interactionMaterial}
            </mesh>
        </group>
    );
});

export default CareerAlley;
