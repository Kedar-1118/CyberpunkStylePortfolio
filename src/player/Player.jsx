import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, CapsuleCollider, useRapier } from '@react-three/rapier';
import { Vector3, Euler } from 'three';
import { useKeyboardControls } from '@react-three/drei';
import useGameStore from '../store/gameStore';

const SPEED = 5;
const JUMP_FORCE = 4;
const MOUSE_SENSITIVITY = 0.002;

export function Player({ position = [0, 2, 0] }) {
    const bodyRef = useRef();
    const { camera, gl } = useThree();
    const { rapier, world } = useRapier();

    const isPaused = useGameStore((state) => state.isPaused);
    const isPlaying = useGameStore((state) => state.isPlaying);

    const velocity = useRef(new Vector3());
    const direction = useRef(new Vector3());
    const euler = useRef(new Euler(0, 0, 0, 'YXZ'));
    const isLocked = useRef(false);

    // Keyboard state
    const keys = useRef({
        forward: false,
        backward: false,
        left: false,
        right: false,
        jump: false,
    });

    // Handle keyboard input
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (isPaused || !isPlaying) return;
            switch (e.code) {
                case 'KeyW': case 'ArrowUp': keys.current.forward = true; break;
                case 'KeyS': case 'ArrowDown': keys.current.backward = true; break;
                case 'KeyA': case 'ArrowLeft': keys.current.left = true; break;
                case 'KeyD': case 'ArrowRight': keys.current.right = true; break;
                case 'Space': keys.current.jump = true; break;
            }
        };

        const handleKeyUp = (e) => {
            switch (e.code) {
                case 'KeyW': case 'ArrowUp': keys.current.forward = false; break;
                case 'KeyS': case 'ArrowDown': keys.current.backward = false; break;
                case 'KeyA': case 'ArrowLeft': keys.current.left = false; break;
                case 'KeyD': case 'ArrowRight': keys.current.right = false; break;
                case 'Space': keys.current.jump = false; break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [isPaused, isPlaying]);

    // Handle pointer lock and mouse look
    useEffect(() => {
        const canvas = gl.domElement;

        const onClick = () => {
            if (!isPaused && isPlaying) {
                canvas.requestPointerLock();
            }
        };

        const onPointerLockChange = () => {
            isLocked.current = document.pointerLockElement === canvas;
        };

        const onMouseMove = (e) => {
            if (!isLocked.current || isPaused) return;

            euler.current.setFromQuaternion(camera.quaternion);
            euler.current.y -= e.movementX * MOUSE_SENSITIVITY;
            euler.current.x -= e.movementY * MOUSE_SENSITIVITY;
            euler.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.current.x));
            camera.quaternion.setFromEuler(euler.current);
        };

        canvas.addEventListener('click', onClick);
        document.addEventListener('pointerlockchange', onPointerLockChange);
        document.addEventListener('mousemove', onMouseMove);

        return () => {
            canvas.removeEventListener('click', onClick);
            document.removeEventListener('pointerlockchange', onPointerLockChange);
            document.removeEventListener('mousemove', onMouseMove);
        };
    }, [camera, gl, isPaused, isPlaying]);

    // Exit pointer lock when paused
    useEffect(() => {
        if (isPaused && document.pointerLockElement) {
            document.exitPointerLock();
        }
    }, [isPaused]);

    useFrame((state, delta) => {
        if (!bodyRef.current || isPaused || !isPlaying) return;

        const body = bodyRef.current;
        const pos = body.translation();

        // Update camera position
        camera.position.set(pos.x, pos.y + 0.5, pos.z);

        // Get movement direction from camera
        direction.current.set(0, 0, 0);

        if (keys.current.forward) direction.current.z -= 1;
        if (keys.current.backward) direction.current.z += 1;
        if (keys.current.left) direction.current.x -= 1;
        if (keys.current.right) direction.current.x += 1;

        direction.current.normalize();

        // Apply camera rotation to movement
        const cameraDirection = new Vector3();
        camera.getWorldDirection(cameraDirection);
        const angle = Math.atan2(cameraDirection.x, cameraDirection.z);

        const moveX = direction.current.x * Math.cos(angle) - direction.current.z * Math.sin(angle);
        const moveZ = direction.current.x * Math.sin(angle) + direction.current.z * Math.cos(angle);

        // Get current velocity
        const currentVel = body.linvel();

        // Apply movement
        body.setLinvel({
            x: moveX * SPEED,
            y: currentVel.y,
            z: moveZ * SPEED,
        }, true);

        // Jumping - check if grounded
        if (keys.current.jump && Math.abs(currentVel.y) < 0.1) {
            body.setLinvel({
                x: currentVel.x,
                y: JUMP_FORCE,
                z: currentVel.z,
            }, true);
            keys.current.jump = false;
        }
    });

    return (
        <RigidBody
            ref={bodyRef}
            position={position}
            enabledRotations={[false, false, false]}
            linearDamping={0.5}
            colliders={false}
        >
            <CapsuleCollider args={[0.5, 0.5]} />
        </RigidBody>
    );
}

export default Player;
