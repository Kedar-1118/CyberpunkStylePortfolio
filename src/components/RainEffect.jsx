import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function RainEffect({ count = 1500, area = 50 }) {
    const meshRef = useRef();

    const [positions, velocities] = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const velocities = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * area;
            positions[i * 3 + 1] = Math.random() * 30;
            positions[i * 3 + 2] = (Math.random() - 0.5) * area;
            velocities[i] = 0.2 + Math.random() * 0.3;
        }

        return [positions, velocities];
    }, [count, area]);

    // Memoize material to prevent recreation
    const material = useMemo(() => (
        <pointsMaterial
            color="#88ccff"
            size={0.05}
            transparent
            opacity={0.6}
            sizeAttenuation
        />
    ), []);

    useFrame((state, delta) => {
        if (!meshRef.current) return;

        const positionsArray = meshRef.current.geometry.attributes.position.array;
        const halfArea = area * 0.5;

        // Optimized loop - reduced operations
        for (let i = 0; i < count; i++) {
            const idx = i * 3 + 1;
            positionsArray[idx] -= velocities[i];

            if (positionsArray[idx] < 0) {
                positionsArray[idx] = 30;
                positionsArray[i * 3] = (Math.random() - 0.5) * area;
                positionsArray[i * 3 + 2] = (Math.random() - 0.5) * area;
            }
        }

        meshRef.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            {material}
        </points>
    );
}

export default RainEffect;
