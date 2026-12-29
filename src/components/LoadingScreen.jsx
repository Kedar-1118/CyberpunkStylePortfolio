import { useRef, useState, useEffect } from 'react';
import useGameStore from '../store/gameStore';
import { useProfile } from '../utils/usePortfolioData';
import './LoadingScreen.css';

export function LoadingScreen() {
    const { profile } = useProfile();
    const isLoading = useGameStore((state) => state.isLoading);
    const startGame = useGameStore((state) => state.startGame);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [loadingComplete, setLoadingComplete] = useState(false);

    useEffect(() => {
        // Simulate loading progress
        const interval = setInterval(() => {
            setLoadingProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setLoadingComplete(true), 500);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 200);

        return () => clearInterval(interval);
    }, []);

    const handleStart = () => {
        startGame();
    };

    if (!isLoading) return null;

    return (
        <div className="loading-screen">
            <div className="loading-background">
                <div className="grid-overlay"></div>
                <div className="scan-line"></div>
            </div>

            <div className="loading-content">
                <div className="logo-container">
                    <h1 className="cyber-logo">
                        <span className="glitch" data-text={profile?.name || 'PORTFOLIO'}>
                            {profile?.name || 'PORTFOLIO'}
                        </span>
                    </h1>
                    <p className="tagline">{profile?.role || 'DEVELOPER'}</p>
                </div>

                <div className="loading-bar-container">
                    <div className="loading-label">
                        <span>INITIALIZING NEURAL INTERFACE</span>
                        <span>{Math.min(100, Math.round(loadingProgress))}%</span>
                    </div>
                    <div className="loading-bar">
                        <div
                            className="loading-fill"
                            style={{ width: `${Math.min(100, loadingProgress)}%` }}
                        ></div>
                    </div>
                </div>

                {loadingComplete && (
                    <button className="start-btn" onClick={handleStart}>
                        <span className="btn-content">
                            <span className="btn-icon">▶</span>
                            <span className="btn-text">ENTER THE GRID</span>
                        </span>
                        <div className="btn-glow"></div>
                    </button>
                )}

                <div className="loading-hints">
                    <div className="hint-item">
                        <span className="hint-key">WASD</span>
                        <span className="hint-desc">Move</span>
                    </div>
                    <div className="hint-item">
                        <span className="hint-key">MOUSE</span>
                        <span className="hint-desc">Look</span>
                    </div>
                    <div className="hint-item">
                        <span className="hint-key">E</span>
                        <span className="hint-desc">Interact</span>
                    </div>
                </div>
            </div>

            <div className="loading-footer">
                <p>© 2024 {profile?.name} • CYBER PORTFOLIO v1.0</p>
            </div>
        </div>
    );
}

export default LoadingScreen;
