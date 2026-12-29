import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { KeyboardControls } from '@react-three/drei';

import CyberCity from './scenes/CyberCity';
import GameHUD from './components/GameHUD';
import PauseMenu from './components/PauseMenu';
import Modal from './components/Modal';
import LoadingScreen from './components/LoadingScreen';
import useGameStore from './store/gameStore';

import './App.css';

// Keyboard controls mapping
const keyboardMap = [
  { name: 'forward', keys: ['KeyW', 'ArrowUp'] },
  { name: 'backward', keys: ['KeyS', 'ArrowDown'] },
  { name: 'left', keys: ['KeyA', 'ArrowLeft'] },
  { name: 'right', keys: ['KeyD', 'ArrowRight'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'interact', keys: ['KeyE'] },
];

function App() {
  const isLoading = useGameStore((state) => state.isLoading);
  const isPlaying = useGameStore((state) => state.isPlaying);

  return (
    <div className="app-container">
      {/* Loading Screen */}
      <LoadingScreen />

      {/* Main 3D Canvas */}
      <KeyboardControls map={keyboardMap}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 2, 5] }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
          }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
          }}
        >
          <Suspense fallback={null}>
            <CyberCity />
          </Suspense>
        </Canvas>
      </KeyboardControls>

      {/* UI Overlays */}
      <GameHUD />
      <PauseMenu />
      <Modal />

      {/* Click to start overlay */}
      {isPlaying && !isLoading && (
        <div className="click-to-play">
          Click to enable controls
        </div>
      )}
    </div>
  );
}

export default App;
