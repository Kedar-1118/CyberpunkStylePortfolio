import { useRef, memo, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import { useContact } from '../../utils/usePortfolioData';

export const NetworkHub = memo(function NetworkHub({ position = [25, 0, -10] }) {
    const { contact } = useContact();

    const handleOpenLink = (url) => {
        window.open(url, '_blank');
    };

    // Memoize materials
    const consoleMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a20"
            emissive="#ff3366"
            emissiveIntensity={0.2}
        />
    ), []);

    const consoleTopMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#1a1a30"
            emissive="#ff3366"
            emissiveIntensity={0.3}
        />
    ), []);

    const ringMaterial = useMemo(() => (
        <meshBasicMaterial color="#ff3366" transparent opacity={0.6} />
    ), []);

    const groundMaterial = useMemo(() => (
        <meshBasicMaterial color="#ff3366" transparent opacity={0.1} />
    ), []);

    return (
        <group position={position}>
            {/* Zone Label */}
            <Text
                position={[0, 7, 0]}
                fontSize={0.6}
                color="#ff3366"
                anchorX="center"
            >
                NETWORK HUB
                <meshBasicMaterial color="#ff3366" toneMapped={false} />
            </Text>

            {/* Central Console */}
            <mesh position={[0, 1.5, 0]}>
                <cylinderGeometry args={[2, 2.5, 3, 6]} />
                {consoleMaterial}
            </mesh>

            {/* Console Top */}
            <mesh position={[0, 3.1, 0]}>
                <cylinderGeometry args={[1.8, 2, 0.2, 6]} />
                {consoleTopMaterial}
            </mesh>

            {/* Holographic Ring */}
            <Float speed={1} rotationIntensity={0.5}>
                <mesh position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[2.5, 0.05, 12, 24]} />
                    {ringMaterial}
                </mesh>
            </Float>

            {/* Contact Icons */}
            <ContactIcon
                position={[3, 4, 0]}
                icon="GH"
                label="GITHUB"
                color="#00ffff"
                onClick={() => handleOpenLink(contact?.github)}
            />
            <ContactIcon
                position={[-3, 4, 0]}
                icon="IN"
                label="LINKEDIN"
                color="#0077b5"
                onClick={() => handleOpenLink(contact?.linkedin)}
            />
            <ContactIcon
                position={[0, 4, 3]}
                icon="@"
                label="EMAIL"
                color="#ff00ff"
                onClick={() => window.location.href = `mailto:${contact?.email}`}
            />
            <ContactIcon
                position={[0, 4, -3]}
                icon="CV"
                label="RESUME"
                color="#00ff88"
                onClick={() => handleOpenLink(contact?.resume)}
            />

            {/* Data Streams */}
            {[0, 1, 2, 3].map((i) => (
                <DataStream key={i} index={i} />
            ))}

            {/* Ground Glow */}
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} matrixAutoUpdate={false}>
                <circleGeometry args={[5, 24]} />
                {groundMaterial}
            </mesh>

            {/* Lights */}
            <pointLight position={[0, 6, 0]} color="#ff3366" intensity={5} distance={12} />
        </group>
    );
});

const ContactIcon = memo(function ContactIcon({ position, icon, label, color, onClick }) {
    const groupRef = useRef();

    // Memoize material
    const iconMaterial = useMemo(() => (
        <meshStandardMaterial
            color="#0a0a20"
            emissive={color}
            emissiveIntensity={0.5}
        />
    ), [color]);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1;
        }
    });

    return (
        <group ref={groupRef} position={position}>
            <Float speed={3} floatIntensity={0.2}>
                {/* Icon Background */}
                <mesh
                    onClick={onClick}
                    onPointerEnter={() => { document.body.style.cursor = 'pointer'; }}
                    onPointerLeave={() => { document.body.style.cursor = 'default'; }}
                >
                    <boxGeometry args={[1.2, 1.2, 0.2]} />
                    {iconMaterial}
                </mesh>

                {/* Icon Text */}
                <Text
                    position={[0, 0, 0.15]}
                    fontSize={0.4}
                    color={color}
                    anchorX="center"
                    anchorY="middle"
                >
                    {icon}
                    <meshBasicMaterial color={color} toneMapped={false} />
                </Text>

                {/* Label */}
                <Text
                    position={[0, -1, 0]}
                    fontSize={0.15}
                    color={color}
                    anchorX="center"
                >
                    {label}
                    <meshBasicMaterial color={color} toneMapped={false} />
                </Text>
            </Float>

            {/* Glow */}
            <pointLight color={color} intensity={0.5} distance={3} />
        </group>
    );
});

const DataStream = memo(function DataStream({ index }) {
    const streamRef = useRef();
    const angle = (index / 4) * Math.PI * 2;
    const radius = 4;

    // Memoize material
    const streamMaterial = useMemo(() => (
        <meshBasicMaterial color="#ff3366" transparent opacity={0.6} />
    ), []);

    useFrame((state) => {
        if (streamRef.current) {
            streamRef.current.position.y =
                (state.clock.elapsedTime * 2 + index * 2) % 8;
        }
    });

    return (
        <mesh
            ref={streamRef}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
        >
            <cylinderGeometry args={[0.02, 0.02, 0.5, 6]} />
            {streamMaterial}
        </mesh>
    );
});

export default NetworkHub;
