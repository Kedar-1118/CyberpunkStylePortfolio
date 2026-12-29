import { useEffect } from 'react';
import useGameStore from '../store/gameStore';
import { useProfile } from '../utils/usePortfolioData';
import './GameHUD.css';

export function GameHUD() {
    const { profile } = useProfile();
    const currentZone = useGameStore((state) => state.currentZone);
    const showInteractionPrompt = useGameStore((state) => state.showInteractionPrompt);
    const interactionTarget = useGameStore((state) => state.interactionTarget);
    const isPaused = useGameStore((state) => state.isPaused);
    const isPlaying = useGameStore((state) => state.isPlaying);

    if (!isPlaying || isPaused) return null;

    const zoneNames = {
        spawn: 'NEON GATE',
        about: 'IDENTITY TERMINAL',
        skills: 'SKILL CORE DISTRICT',
        projects: 'MEGA STRUCTURE ZONE',
        experience: 'CAREER ALLEY',
        achievements: 'TROPHY VAULT',
        contact: 'NETWORK HUB',
    };

    return (
        <div className="game-hud">
            {/* Top left - Player info */}
            <div className="hud-top-left">
                <div className="hud-player-name">{profile?.name || 'PLAYER'}</div>
                <div className="hud-zone">
                    <span className="zone-label">LOCATION:</span>
                    <span className="zone-name">{zoneNames[currentZone] || 'UNKNOWN SECTOR'}</span>
                </div>
            </div>

            {/* Top right - Controls hint */}
            <div className="hud-top-right">
                <div className="hud-controls">
                    <div className="control-item">
                        <span className="key">WASD</span>
                        <span className="action">MOVE</span>
                    </div>
                    <div className="control-item">
                        <span className="key">MOUSE</span>
                        <span className="action">LOOK</span>
                    </div>
                    <div className="control-item">
                        <span className="key">E</span>
                        <span className="action">INTERACT</span>
                    </div>
                    <div className="control-item">
                        <span className="key">ESC</span>
                        <span className="action">MENU</span>
                    </div>
                </div>
            </div>

            {/* Center - Crosshair */}
            <div className="hud-crosshair">
                <svg width="20" height="20" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="2" fill="none" stroke="cyan" strokeWidth="1" />
                    <line x1="10" y1="0" x2="10" y2="6" stroke="cyan" strokeWidth="1" />
                    <line x1="10" y1="14" x2="10" y2="20" stroke="cyan" strokeWidth="1" />
                    <line x1="0" y1="10" x2="6" y2="10" stroke="cyan" strokeWidth="1" />
                    <line x1="14" y1="10" x2="20" y2="10" stroke="cyan" strokeWidth="1" />
                </svg>
            </div>

            {/* Bottom center - Interaction prompt */}
            {showInteractionPrompt && (
                <div className="hud-interaction-prompt">
                    <span className="prompt-key">[E]</span>
                    <span className="prompt-action">
                        {interactionTarget?.action || 'INTERACT'}
                    </span>
                </div>
            )}

            {/* Bottom left - Zone indicator bars */}
            <div className="hud-bottom-left">
                <div className="hud-scanner">
                    <div className="scanner-line"></div>
                </div>
            </div>
        </div>
    );
}

export default GameHUD;
