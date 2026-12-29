import { useRef, useMemo, memo } from 'react';
import { Text, Float } from '@react-three/drei';
import { useProjects } from '../../utils/usePortfolioData';
import useGameStore from '../../store/gameStore';
import * as THREE from 'three';

export const MegaStructureZone = memo(function MegaStructureZone({ position = [20, 0, 20] }) {
    const { projects } = useProjects();
    const openModal = useGameStore((state) => state.openModal);

    // Memoize materials
    const plazaMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a15"
            emissive="#00ffff"
            emissiveIntensity={0.05}
        />
    ), []);

    const holoMaterial = useMemo(() => (
        <meshBasicMaterial color="#00ffff" transparent opacity={0.5} />
    ), []);

    return (
        <group position={position}>
            {/* Zone Label */}
            <Text
                position={[0, 15, 0]}
                fontSize={0.7}
                color="#00ffff"
                anchorX="center"
            >
                MEGA STRUCTURE ZONE
                <meshBasicMaterial color="#00ffff" toneMapped={false} />
            </Text>

            {/* Project Buildings */}
            {projects.map((project, index) => {
                const angle = (index / projects.length) * Math.PI * 2;
                const radius = 8;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;

                return (
                    <ProjectBuilding
                        key={project.id || index}
                        project={project}
                        position={[x, 0, z]}
                        rotation={[0, -angle + Math.PI, 0]}
                        onClick={() => openModal('project', project)}
                    />
                );
            })}

            {/* Central Plaza */}
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <circleGeometry args={[12, 24]} />
                {plazaMaterial}
            </mesh>

            {/* Central Hologram */}
            <Float speed={1} rotationIntensity={0.2}>
                <mesh position={[0, 4, 0]}>
                    <torusGeometry args={[2, 0.1, 12, 24]} />
                    {holoMaterial}
                </mesh>
            </Float>

            {/* Ambient Light */}
            <pointLight position={[0, 10, 0]} color="#00ffff" intensity={3} distance={25} />
        </group>
    );
});

const ProjectBuilding = memo(function ProjectBuilding({ project, position, rotation, onClick }) {
    const height = project.featured ? 10 : 7;

    // Memoize materials
    const buildingMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a20"
            emissive="#00ffff"
            emissiveIntensity={0.1}
        />
    ), []);

    // Memoize edges geometry - expensive to create
    const edgesGeom = useMemo(() => (
        new THREE.EdgesGeometry(new THREE.BoxGeometry(3.05, height + 0.05, 3.05))
    ), [height]);

    const edgesMaterial = useMemo(() => (
        <lineBasicMaterial color={project.featured ? "#ff00ff" : "#00ffff"} />
    ), [project.featured]);

    const signMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#000"
            emissive={project.featured ? "#ff00ff" : "#00ffff"}
            emissiveIntensity={0.3}
        />
    ), [project.featured]);

    const interactionMaterial = useMemo(() => (
        <meshBasicMaterial transparent opacity={0} />
    ), []);

    // Pre-compute window colors
    const windowColors = useMemo(() => {
        return [...Array(Math.floor(height / 2))].map(() =>
            Math.random() > 0.3 ? "#003344" : "#001122"
        );
    }, [height]);

    return (
        <group position={position} rotation={rotation}>
            {/* Building Base */}
            <mesh position={[0, height / 2, 0]}>
                <boxGeometry args={[3, height, 3]} />
                {buildingMaterial}
            </mesh>

            {/* Neon Edges */}
            <lineSegments position={[0, height / 2, 0]} geometry={edgesGeom}>
                {edgesMaterial}
            </lineSegments>

            {/* Project Name Sign */}
            <mesh position={[0, height - 1, 1.6]} matrixAutoUpdate={false}>
                <boxGeometry args={[2.5, 0.8, 0.1]} />
                {signMaterial}
            </mesh>

            <Text
                position={[0, height - 1, 1.7]}
                fontSize={0.2}
                color={project.featured ? "#ff00ff" : "#00ffff"}
                anchorX="center"
                maxWidth={2.3}
            >
                {project.title}
                <meshBasicMaterial color={project.featured ? "#ff00ff" : "#00ffff"} toneMapped={false} />
            </Text>

            {/* Windows - pre-computed colors */}
            {windowColors.map((color, i) => (
                <mesh key={i} position={[0, i * 2 + 1.5, 1.51]} matrixAutoUpdate={false}>
                    <planeGeometry args={[2, 0.8]} />
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={0.8}
                    />
                </mesh>
            ))}

            {/* Interaction Zone */}
            <mesh
                position={[0, 2, 3]}
                visible={false}
                onClick={onClick}
                onPointerEnter={() => { document.body.style.cursor = 'pointer'; }}
                onPointerLeave={() => { document.body.style.cursor = 'default'; }}
            >
                <boxGeometry args={[4, 4, 2]} />
                {interactionMaterial}
            </mesh>

            {/* Building Light */}
            <pointLight
                position={[0, height, 2]}
                color={project.featured ? "#ff00ff" : "#00ffff"}
                intensity={1}
                distance={6}
            />
        </group>
    );
});

export default MegaStructureZone;
